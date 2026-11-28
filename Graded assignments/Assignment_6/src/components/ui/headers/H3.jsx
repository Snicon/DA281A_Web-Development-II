/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

/**
 * Rubriknivå 1, i grund och botten ett h3-element med lite tailwindklasser för styling.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Texten för rubriken
 * @param {string} props.className - Evenutella önskade css-klasser
 * @returns {React.JSX.Element}
 */
export default function H3({children, className}) {
    return <h3 className={`text-2xl font-bold mt-4 mb-2 ${className}`}>{children}</h3>;
}