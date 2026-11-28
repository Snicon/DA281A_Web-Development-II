/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

import Panel from "../Panel.jsx";
import H2 from "../../headers/H2.jsx";
import SpeciesInfoRow from "../../SpeciesInfoRow.jsx";
import {Cog8ToothIcon} from "@heroicons/react/24/solid/index.js";
import ErrorMessage from "../../messages/ErrorMessage.jsx";
import AudioRecordingWrapper from "../../audio/AudioRecordingWrapper.jsx";

/**
 * Artpanelen visar data om en vald art förutsatt att användaren har valt en observation.
 *
 * @param {Object} props
 * @param {Object} props.taxonomy - Taxanomidatan som ska visas i gränssnittet (eller null om ingen data finns än)
 * @param {boolean} props.loadingTaxonomy - Om en förfråan mot API:n laddar för att hämta taxanomidata eller inte
 * @param {string} props.errorTaxonomy - Eventuellt felmeddelande kopplat till taxanomin
 * @param {Object} props.recordings - Ljudinspelningsdatan som ska visas i gränssnittet (eller null om ingen data finns än)
 * @param {boolean} props.loadingRecordings - Om en förfråan mot API:n laddar för att hämta ljudinspelningsdatan eller inte
 * @param {string} props.errorRecordings - Eventuellt felmeddelande kopplat till ljudinspelningarna
 * @returns {React.JSX.Element}
 */
export default function SpeciesPanel({ taxonomy, loadingTaxonomy, errorTaxonomy, recordings, loadingRecordings, errorRecordings }) {
    return (
        <Panel>
            <H2 className="text-3xl font-bold">Species information</H2>

            <ErrorMessage message={errorTaxonomy} />

            { /* Ingen art vald än */ }
            { (taxonomy == null && !loadingTaxonomy) ? (
                <p>Please choose a species to see its information.</p>
            ) : (
                /* Taxanomidata laddas */
                loadingTaxonomy ? (
                    <div className="flex flex-col items-center justify-center mt-24 mb-24">
                        <Cog8ToothIcon className="size-24 text-zinc-400 animate-spin" />
                        <p className="text-2xl text-zinc-900 font-medium">Loading...</p>
                    </div>
                ) : (
                    /* Visar taxanomidata + ljudinspelningsdata */
                    <>
                        <dl>
                            <SpeciesInfoRow title="Name" text={taxonomy && taxonomy[0].comName} />
                            <SpeciesInfoRow title="Scientific name" text={taxonomy && taxonomy[0].sciName} />
                            <SpeciesInfoRow title="Order" text={taxonomy && taxonomy[0].order} />
                            <SpeciesInfoRow title="Family name" text={taxonomy && taxonomy[0].familyComName} />
                            <SpeciesInfoRow title="Scientific family name" text={taxonomy && taxonomy[0].familySciName}/>
                        </dl>

                        <AudioRecordingWrapper taxonomy={taxonomy} recordings={recordings} loading={loadingRecordings} error={errorRecordings} />
                    </>
                )
            )}
        </Panel>
    );
}