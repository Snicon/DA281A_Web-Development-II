/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.
import H1 from "../headers/H1.jsx";

/**
 * Webbplatsens header, ger en kort introduktion till webbplatsen.
 * @returns {React.JSX.Element}
 */
export default function HeaderPanel() {
    return (
      <header className="bg-green-800 px-4 py-12 rounded-md shadow-lg mb-12 text-center">
          <H1>Welcome to Biirble Maps</H1>

          <p className="text-2xl text-zinc-50">
              Get an overview of bird observations in Sweden for the last 30 days.
          </p>
      </header>
    );
}