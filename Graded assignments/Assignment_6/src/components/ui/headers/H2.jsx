/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

/**
 * Rubriknivå 2, i grund och botten ett h2-element med lite tailwindklasser för styling.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Texten för rubriken
 * @param {string} props.className - Evenutella önskade css-klasser
 * @returns {React.JSX.Element}
 */
export default function H2({children, className}) {
    return (
        <h2 className={`text-3xl font-bold mb-2 ${className}`}>{children}</h2>
    )
}