/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

import HeaderPanel from "./components/ui/panels/HeaderPanel.jsx";
import FlexRow from "./components/layout/FlexRow.jsx";
import FooterPanel from "./components/ui/panels/FooterPanel.jsx";
import {useEffect, useMemo, useState} from "react";
import EbirdAPI from './api/EbirdAPI.js'
import XenoCantoAPI from "./api/XenoCantoAPI.js";
import SpeciesPanel from "./components/ui/panels/specialized/SpeciesPanel.jsx";
import MapPanel from "./components/ui/panels/specialized/MapPanel.jsx";

/**
 * Startpunkten/rotkomponenten för React-applikationen
 * @returns {React.JSX.Element}
 */
function App() {
    /* Det finns tveklöst bättre sätt att hantera state för att städa up koden nedan, men jag har valt att hålla det
    * enkelt och begripligt för en nybörjare i React då kursen går in väldigt lätt på React och uppgiften är U/G.
    *
    * Rimligtvis kan useReducer-hooken och objekt introduceras för att använda en useState åt varje "kategori" av
    * state istället för en state av data, en annan för om det laddar och en tredje för eventuella fel för varje
    * "kategori".
    */
    const [selectedObservation, setSelectedObservation] = useState(null);

    const [observations, setObservations] = useState([]);
    const [errorObservations, setErrorObservations] = useState("");

    const [taxonomy, setTaxonomy] = useState(null);
    const [loadingTaxonomy, setLoadingTaxonomy] = useState(false);
    const [errorTaxonomy, setErrorTaxonomy] = useState("");

    const [recordings, setRecordings] = useState([]);
    const [loadingRecordings, setLoadingRecordings] = useState(false);
    const [errorRecordings, setErrorRecordings] = useState("");

    const ebirdApi = useMemo(() => new EbirdAPI("LÄGG IN API-NYCKEL HÄR"), []);
    const xenoCantoApi = useMemo(() => new XenoCantoAPI("LÄGG IN API-NYCKEL HÄR"), []);

    useEffect(() => {
        let cancelled = false;

        async function loadObservations() {
            try {
                setErrorObservations("");

                const locData = await ebirdApi.getRecentObservationsInRegion("SE");

                if (!cancelled) {
                    setObservations(locData);
                }
            } catch (error) {
                if (!cancelled) setErrorObservations(error.message || "Something went wrong.");
                console.error(error);
            }
        }

        loadObservations();

        return () => {
            cancelled = true; // För att motverka uppdateringar till state om komponeneten avmonterar
        }

    }, [ebirdApi]);

    useEffect(() => {
        let cancelled = false;

        async function loadTaxonomy() {
            if (selectedObservation) {
                try {
                    setLoadingTaxonomy(true);
                    setErrorTaxonomy("");

                    const data = await ebirdApi.getSpeciesTaxonomyBySpeciesCode(selectedObservation.speciesCode);

                    if (!cancelled) {
                        setTaxonomy(data);
                    }
                } catch (error) {
                    if (!cancelled) setErrorTaxonomy(error.message || "Something went wrong.");
                    console.error(error);
                } finally {
                    if (!cancelled) setLoadingTaxonomy(false);
                }
            } else {
                setTaxonomy(null);
            }
        }

        loadTaxonomy();

        return () => {
            cancelled = true; // För att motverka uppdateringar till state om komponeneten avmonterar
        }
    }, [selectedObservation, ebirdApi]);

    useEffect(() => {
        let cancelled = false;

        async function loadRecordingData() {
            if (selectedObservation) {
                try {
                    setLoadingRecordings(true);
                    setErrorRecordings("");

                    const recData = await xenoCantoApi.getSpeciesRecordings(selectedObservation.sciName);

                    if (!cancelled) {
                        setRecordings(recData);
                    }
                } catch (error) {
                    if (!cancelled) setErrorRecordings(error.message || "Something went wrong.");
                    console.error(error);
                } finally {
                    if (!cancelled) setLoadingRecordings(false);
                }
            } else {
                setRecordings([]);
            }
        }

        loadRecordingData();

        return () => {
            cancelled = true; // För att motverka uppdateringar till state om komponeneten avmonterar
        }
    }, [selectedObservation, xenoCantoApi])

    return (
        <div className="max-w-2xl xl:max-w-7xl mx-auto mt-12 px-4 xl:px-0">
            <HeaderPanel/>

            <FlexRow>
                <MapPanel
                    error={errorObservations}
                    speciesData={taxonomy}
                    observations={observations}
                    setSelectedObservation={setSelectedObservation}
                />
                <SpeciesPanel
                    taxonomy={taxonomy}
                    loadingTaxonomy={loadingTaxonomy}
                    errorTaxonomy={errorTaxonomy}
                    recordings={recordings}
                    loadingRecordings={loadingRecordings}
                    errorRecordings={errorRecordings}
                />
            </FlexRow>
            <FooterPanel />
        </div>
    )
}

export default App
