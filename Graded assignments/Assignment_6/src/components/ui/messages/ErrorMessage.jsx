/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

/**
 * Komponent för felmeddelanden, om det finns ett felmeddelande definierat i props visas ett felmeddelande.
 * @param {Object} props
 * @param {Object} props.message - Det önskade felmeddelandet.
 * @returns {React.JSX.Element}
 */
export default function ErrorMessage({message}) {
    return (
        <>
            { message && (
                <p className="text-red-600 my-4"><span className="font-bold">Whoops!</span> {message}</p>
            )}
        </>
    )
}