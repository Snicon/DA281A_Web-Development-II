/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

/**
 * Väldigt enkel react-komponent som enkelt förklarat agerar flex-container för layouten.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - React-element som barn, tänk innehållet i flex containern.
 * @param {string | undefined} props.className - Klassnamn som kan används för CSS.
 * @returns {React.JSX.Element}
 */
export default function FlexRow({children, className}) {
    return (
        <div className={`flex justify-between gap-6 flex-col xl:flex-row ${className}`}> {/* flex-direction: column för små enheter, flex-direction: row för större enheter */}
            {children}
        </div>
    );
}