/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

/**
 * Kombinerar dt och dd för att visa information om en art.
 * @param {Object} props
 * @param {string} props.title - Titeln/termen
 * @param {string} props.text - Förklaringen/beskrivning av titeln/termen
 * @returns {React.JSX.Element}
 */
export default function SpeciesInfoRow({title, text}) {
    return (
        <div className="flex justify-between">
            <dt className="font-bold">{title}:</dt>
            <dd className="font-mono text-right">{text}</dd>
        </div>
    )
}