/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

import API from "./API.js"; // Importerar bas-/superklassen.

/**
 * Subklass till {@link API}-klassen, här definieras funktioner för att hämta data från varje "endpoint". Alla funktioner
 * kallar på {@link getData} från bas-/superklassen med en fullständig url som argument för funktionens URL-parameter.
 * Detta kan enkelt ses som enkelt "tunt" lager över getData-funktionen för att samla alla relevanta url:er på ett ställe
 * för enklare underhåll av koden.
 *
 * {@link https://documenter.getpostman.com/view/664302/S1ENwy59#intro API dokumentation}
 */
class EbirdAPI extends API {
    constructor(key) { // Nyckeln hämtas från parametern för att göra det möjligt att använda olika nyckel, även om den funktionaliteten inte lär användas något.
        const baseURL = "https://api.ebird.org/v2"; // Bas-URL för API:n, alla funktioner nedan lägger till på denna sträng utefter behov
        const keyHeaderKey = "X-eBirdApiToken"; // Header-nyckeln för API-nyckeln som används för autentisering
        super(baseURL, keyHeaderKey, key); // Kallar konstruktorn i bas/superklassen med de givna värdena
    }

    /**
     * Hämtar taxonomin för en art baserat på den givna artkoden.
     *
     * @async
     * @param speciesCode - Artnyckeln (den unika identifieraren för en art i Ebird API:n).
     * @returns {Promise<*>} - Ett "löfte" som "resolverar" (resolves) till tolkad (parsed) JSON-data.
     */
    async getSpeciesTaxonomyBySpeciesCode(speciesCode) {
        const url = `${this.baseURL}/ref/taxonomy/ebird?fmt=json&species=${speciesCode}`; // Fullständig URL, baserat på API-dokumentationen, se klassens JSDoc.
        return await this.getData(url);
    }

    /**
     * Hämtar alla de senaste observationerna (upp till 30 dagar enligt dokumentationen).
     *
     * @param regionCode - Regionkoden avser den unika identifieraren för en region, vilket bland annat kan vara ett land. "SE" används för Sverige. Se API-dokumentaiton för fullständig infromation.
     * @returns {Promise<*>} - Ett "löfte" som "resolverar" (resolves) till tolkad (parsed) JSON-data.
     */
    async getRecentObservationsInRegion(regionCode) {
        const url = `${this.baseURL}/data/obs/${regionCode}/recent`; // Fullständig URL, baserat på API-dokumentationen, se klassens JSDoc.
        return await this.getData(url);
    }

}

export default EbirdAPI; // Exporterar klassen