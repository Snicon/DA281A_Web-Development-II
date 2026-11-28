/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

import API from "./API.js"; // Importerar bas-/superklassen.

/**
 * Subklass till {@link API}-klassen, här definieras funktioner för att hämta data från varje "endpoint". Alla funktioner
 * kallar på {@link getData} från bas-/superklassen med en fullständig url som argument för funktionens URL-parameter.
 * Detta kan enkelt ses som enkelt "tunt" lager över getData-funktionen för att samla alla relevanta url:er på ett ställe
 * för enklare underhåll av koden.
 *
 * {@link https://xeno-canto.org/explore/api API dokumentation}
 */
class XenoCantoAPI extends API {
    constructor(key) { // Nyckeln hämtas från parametern för att göra det möjligt att använda olika nyckel, även om den funktionaliteten inte lär användas något.
        const baseURL = "https://xeno-canto.org/api/3/recordings"; // Bas-URL för API:n, alla funktioner nedan lägger till på denna sträng utefter behov
        const keyHeaderKey = null; // Header-nyckeln för API-nyckeln som används för autentisering
        super(baseURL, keyHeaderKey, key) // Kallar konstruktorn i bas/superklassen med de givna värdena
    }

    /**
     * Hämtar ljudinspelningar av den givna arten (obs: enbart inspelningar gjorda i Sverige).
     *
     * @param species - Den art ljudinspelningarna ska vara av (här används det vetenskapliga namnet av arten, lowercase används i dokumentationen - jag har inte testat med annat än lowercase).
     * @returns {Promise<*>} - Ett "löfte" som "resolverar" (resolves) till tolkad (parsed) JSON-data.
     */
    async getSpeciesRecordings(species) {
        const url = `${this.baseURL}?query=sp:"${species}"+cnt:"Sweden"&key=${this.key}`; // Fullständig URL, baserat på API-dokumentationen, se klassens JSDoc.
        return await this.getData(url);
    }
}

export default XenoCantoAPI; // Exporterar klassen