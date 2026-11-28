/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

import AudioRecording from "./AudioRecording.jsx";
import {useState} from "react";
import Button from "../buttons/Button.jsx";
import {Cog8ToothIcon} from "@heroicons/react/24/solid/index.js";
import ErrorMessage from "../messages/ErrorMessage.jsx";

export default function AudioRecordingWrapper({taxonomy, recordings, loading, error}) {
    const recordingList = recordings?.recordings ?? []; // Använder tom array om data saknas
    const totalRecordings = recordingList.length; // Det totala antalet inspelningar

    // State som håller koll på vilken ljudinsplening som är vald
    const [recordingIndex, setRecordingIndex] = useState(0);

    const currentRecording = recordingList[recordingIndex];
    const scientificName = taxonomy[0]?.sciName;

    const handleNextRecording = () => {
        setRecordingIndex(index => Math.min(index + 1, totalRecordings - 1));
    }

    const handlePreviousRecording = () => {
        setRecordingIndex(index => Math.max(index - 1, 0));
    }

    return (
        <>
            {loading ? ( // Visar laddningsindikator
                <div className="flex flex-col items-center justify-center mt-24 mb-24">
                    <Cog8ToothIcon className="size-24 text-zinc-400 animate-spin" />
                    <p className="text-2xl text-zinc-900 font-medium">Loading...</p>
                </div>
            ) : totalRecordings > 0 && currentRecording ? ( // Renderar "ljudkontroll"
                <>
                    <AudioRecording recording={currentRecording} index={recordingIndex} totalRecordings={totalRecordings} />

                    <div className="flex justify-between items-center mt-6 space-x-12 md:space-x-2">
                        <Button disabled={recordingIndex === 0} handleClick={handlePreviousRecording}>Previous recording</Button>
                        <p className="hidden md:block text-sm">Currently selected: {recordingIndex + 1} / {totalRecordings}</p>
                        <Button disabled={recordingIndex === totalRecordings - 1} handleClick={handleNextRecording}>Next Recording</Button>
                    </div>
                </>
            ) : ( // Inga ljudinspleningar av arten kunde hittas i Sverige.
                <div>
                    <h3 className="text-2xl font-bold mt-4 mb-2">Audio recording</h3>
                    <p>There are no audio recordings made in Sweden of this bird (in the Xeno-Canto database); you may find recordings outside of Sweden if you search for this species on their website instead.</p>
                    <a className="text-red-800 hover:text-red-500 mt-2 underline" target="_blank" href={`https://xeno-canto.org/species/${(scientificName).replaceAll(" ", "-")}`}>Search for recordings of this species on the Xeno-Canto website (opens in a new tab).</a>
                </div>
            )}

            <ErrorMessage message={error} />
        </>
    )
}