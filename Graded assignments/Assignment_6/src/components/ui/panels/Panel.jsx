/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

/**
 * En glorifierad div med bankgrundsfärg och skuggning.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Innehållet som ska visas i panelen.
 * @returns {React.JSX.Element}
 */
export default function Panel({children}) {
    return (
        <div className="bg-white p-6 rounded-md shadow-lg w-full">
            {children}
        </div>
    );
}