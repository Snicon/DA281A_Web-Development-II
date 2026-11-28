/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

/**
 * Rubriknivå 1, i grund och botten ett h1-element med lite tailwindklasser för styling.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Texten för rubriken
 * @param {string} props.className - Evenutella önskade css-klasser
 * @returns {React.JSX.Element}
 */
export default function H1({ children, className }) {
    return (
        <h1 className={`text-5xl text-white font-bold uppercase tracking-wide ${className}`}>{children}</h1>
    )
}