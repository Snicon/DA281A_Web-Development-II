/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation

/**
 * API-klassen agerar bas-/superklass för {@link EbirdAPI} och {@link XenoCantoAPI}. Klassen är utformad för att minska kodduplicering,
 * eftersom de olika API:erna i grund och botten kommunicerar JSON-data genom samma medel.
 *
 * Konstruktorn mottar en basurl för exempel se valfri subklass i api-katalogen. Denna URL används för att göra
 * förfrågningar utan att behöva upprepa samma URL-del i flera olika strängar. Ytterligare används en keyHeaderKey
 * för att ta emot API-nyckel vid förfrågningar som kräver denna typ av autentisering (se {@link EbirdAPI}).
 * {@link XenoCantoAPI} använder istället nyckeln direkt i URL:en. Slutligen mottar konstruktorn den omtalade nyckeln.
 */
class API {
    constructor(baseURL, keyHeaderKey, key) {
        this.baseURL = baseURL;
        this.keyHeaderKey = keyHeaderKey;
        this.key = key;
    }

    /**
     * Funktionen hämtar a-synkroniskt data från den givna URL:en. Om keyHeaderKey inte är null läggs API-nyckel
     * till i headers med den givna header-nyckeln.
     *
     * @async
     * @param url - Den fullständiga URL:en som datan önskas hämtas från med fetch()
     * @returns {Promise<any>} - Ett "löfte" som "resolverar" (resolves) till tolkad (parsed) JSON-data.
     */
    async getData (url) {
        const options = this.keyHeaderKey
        ? { headers: { [this.keyHeaderKey]: this.key } } // Om keyHeaderKey ej är null returneras en headers-"option"
        : undefined; // Annars blir "options" undefined och "options" används inte i fetch-funktionen nedan.

        const response = await fetch(url, options); // Exekverar fetch-funktionen med await och inväntar "löftet"

        if (!response.ok) { // Löftet är inte ok => något har gått galet
            throw new Error(`Request failed: ${response.status} ${response.statusText}.`); // "Kastar" ett undantag
        }
        return await response.json(); // Returnerar löfte som resolverar till tolkad JSON.
    }
}

export default API; // Exporterar klassen