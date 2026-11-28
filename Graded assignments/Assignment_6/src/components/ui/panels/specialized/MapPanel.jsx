/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

import Panel from "../Panel.jsx";
import H2 from "../../headers/H2.jsx";
import LeafletMap from "../../../leaflet/LeafletMap.jsx";
import ErrorMessage from "../../messages/ErrorMessage.jsx";

/**
 * Kartpanelen visar en karta med pins för varje observation.
 *
 * @param {Object} props
 * @param {string} props.error - Eventuellt felmeddelande att visa i gränssnittet
 * @param {Object} props.speciesData - Artdata, bland annat för att kunna visa artnamn i pins
 * @param {Object} props.observations - Observationdata med kordinater och annan infromation om fågelobservationer
 * @param {function} props.setSelectedObservation - Funktion för att välja en observation
 * @returns {React.JSX.Element}
 */
export default function MapPanel({error, speciesData, observations, setSelectedObservation}) {
    return (
        <Panel>
            <div className="mb-4 ">
                <H2>Bird sightings</H2>
                { speciesData  ? (
                    <p><span className="font-bold">{ speciesData[0].comName }</span> has been observed at the marker.</p>
                ) : (
                    <p>Please press on a marker to view information about the species of said marker.</p>
                )}
            </div>

            <LeafletMap observations={observations} setSelectedObservation={setSelectedObservation} />

            <ErrorMessage message={error}/>

            <p className="mt-4 text-zinc-500 text-base">Bird observations and species information (excluding audio recordings) are fetched from the <a className="underline text-green-600 hover:text-green-900" href="https://ebird.org/home">eBird API</a>, a project by the <a className="underline text-red-600 hover:text-red-900" href="https://www.birds.cornell.edu/home/">Cornell Lab of Ornithology</a> at <a className="underline text-red-600 hover:text-red-900" href="https://www.birds.cornell.edu/home/">Cornell University</a>.</p>
            <p className="mt-4 text-zinc-500 text-base">Audio recordings are fetched from the Xeno-canto API which is powered by the <a className="underline text-red-800 hover:text-red-500" href="https://xeno-canto.org/about/xeno-canto">Xeno-canto Foundation</a> and <a className="underline text-red-500 hover:text-red-900" href="https://www.naturalis.nl/en">Naturalis Biodiversity Center</a>.</p>
        </Panel>
    )
}