/**
 * Enkel knappkomponent.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Texten som ska visas på knappen
 * @param handleClick
 * @param param0.disabled
 * @returns {React.JSX.Element}
 */
export default function Button({ children, handleClick, disabled }) {
    return (
        <button disabled={disabled} onClick={handleClick} className="bg-green-600 disabled:bg-zinc-400 focus:outline-4 focus:outline-dotted focus:outline-offset-2 focus:outline-zinc-400 disabled:cursor-default py-2 px-6 rounded-full text-white text-base hover:bg-green-800 hover:cursor-pointer">{children}</button>
    )
}