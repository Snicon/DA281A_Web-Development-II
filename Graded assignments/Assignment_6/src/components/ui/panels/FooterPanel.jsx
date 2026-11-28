/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

/**
 * Webbplatsens footer.
 * @returns {React.JSX.Element}
 */
export default function FooterPanel() {
    return (
      <footer className="bg-white p-6 rounded-md shadow-lg mt-12 text-base text-center mb-12">
          <p>
              This website was created by <a className="underline text-purple-500 font-bold" href="https://snicon.rip">Sixten Peterson</a> for the course <a className="underline text-red-500 font-bold" href="https://mau.se/sok-utbildning/kurser/DA281A">DA281A</a> at <a className="underline text-red-500 font-bold" href="https://mau.se/en/">Malmö University</a>. Source code is available on <a className="underline font-bold" href="https://github.com/Snicon/DA281A_Web-Development-II">GitHub</a>.
          </p>
      </footer>
    );
}