/* Sixten Peterson - aq9300 */
"use strict"; // Använder "use strict;" i enlighet med kravspecifikation.

import {
    MapContainer,
    TileLayer,
    LayerGroup,
    Marker,
    Popup
} from 'react-leaflet';
import SpeciesInfoRow from "../ui/SpeciesInfoRow.jsx";

/**
 * Komponenten består av kartan på webbsidan, kartan härstammar från "react-leaflet"-paketet. Se {@link https://react-leaflet.js.org/docs/start-introduction/ dokumentation}.
 *
 * @param {Object} props
 * @param {Array} props.observations - Lista med observationer att visa på kartan
 * @param {function} props.setSelectedObservation - Sätter vilken observation som är vald i state, vilket i sin tur
 * påverkar andra komponenter
 * @returns {React.JSX.Element}
 */
export default function LeafletMap({observations, setSelectedObservation}) {
    return (
        <MapContainer center={[63, 15]} zoom={4} scrollWheelZoom={true} className="min-w-full aspect-square">
            {/* Credit till OpenStreetMap och Leaflet för kartan */}
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LayerGroup>
                {/* Om observationer inte är undefined skapas en marker och popup för varje observation på kartan. */}
                {observations !== undefined && observations.map((observation, index) =>
                    /* Position sätter positionen på markern, key är ett unikt id - för enkelhetens skull används
                        index från array, slutligen används click event handler för att uppdatera state med den valda
                        observationen att visa mer information om */
                    <Marker
                        position={[observation.lat, observation.lng]}
                        key={index}
                        eventHandlers={{
                            click: () => setSelectedObservation(observation),
                        }}
                    >
                        {/* Popup ruta med information om observationen, inte så mycket mer att säga */}
                        <Popup>
                            <h3 className="text-2xl">{observation.comName}</h3>
                            <SpeciesInfoRow title="Location name" text={observation.locName} />
                            <SpeciesInfoRow title="Latitude" text={observation.lat} />
                            <SpeciesInfoRow title="Longitude" text={observation.lng} />

                            <SpeciesInfoRow title="How many" text={observation.howMany} />
                            <SpeciesInfoRow title="Date time" text={observation.obsDt} />
                        </Popup>
                    </Marker>
                )}

            </LayerGroup>
        </MapContainer>
    );
}
