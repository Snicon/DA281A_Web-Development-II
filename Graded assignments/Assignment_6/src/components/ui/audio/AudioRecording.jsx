/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

import SpeciesInfoRow from "../SpeciesInfoRow.jsx";
import H3 from "../headers/H3.jsx";

/**
 * Komponenten är avsedd att presentera data om en ljudinspelning.
 * @param {Object} props
 * @param {Object} props.recording - Objektet med ljudinspelningsdatan som ska presenteras.
 * @param {int} props.index - Vilket index i listan med ljudfiler ljudfilen ligger i (används för att visa det valda ljudets "id")
 * @param {int} props.totalRecordings - Totalt antal ljudfiler (används för att visa hur många ljudfiler som finns att bläddra mellan).
 * @returns {React.JSX.Element}
 */
export default function AudioRecording({ recording, index, totalRecordings }) {
    return (
        <div>
            {/* Kontrollerar att recording inte är odefinierad, det blir svårt att visa data om det inte finns någon. */}
            { (recording !== undefined) && (
                <>
                    <H3>Audio recording ({index + 1}/{totalRecordings})</H3> {/* Visar vilken ljudinspelning som är vald och hur många det finns att välja mellan */}
                    <p className="text-base mb-4">Up to the 100 last audio recordings of the species. You may find more at the <a className="underline text-green-800 hover:text-green-600" href="https://xeno-canto.org/">xeno-canto.org website</a>.</p>

                    { recording && (
                        /* Bild på sono */
                        <figure>
                            <img className="border rounded-lg w-full" src={recording.sono.med} alt="Sono"/>
                        </figure>
                    )}

                    <audio className="mt-4 mb-6 mx-auto w-full" controls src={recording.file}></audio> {/* Ljudspelare med ljudfilen */}

                    {/* Information om inspelningen */}
                    <dl className="mt-4">
                        <SpeciesInfoRow title="Type" text={recording.type ? recording.type : "Not specified"} />
                        <SpeciesInfoRow title="Stage" text={recording.stage ? recording.stage : "Not specified"} />
                        <SpeciesInfoRow title="Recorder" text={recording.rec} />
                        <SpeciesInfoRow title="Location" text={`${recording.loc}, ${recording.cnt}`} />
                    </dl>

                    <div className="flex flex-col space-y-4 items-center text-center mt-6">
                        <a className="underline text-zinc-500 hover:text-green-600 text-base" target="_blank" hrefLang="en" href={recording.lic}>
                            View recording license. (opens in a new tab)
                        </a>

                        <a className="underline text-zinc-500 hover:text-green-600 text-base" target="_blank" hrefLang="en" href={recording.url}>
                            View more information about recording at the xeno-canto.org website. (opens in a new tab)
                        </a>
                    </div>
                </>
            )}
        </div>
    )
}