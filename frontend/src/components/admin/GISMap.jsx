import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons for different partner types
const createCustomIcon = (color) => {
    return L.divIcon({
        className: 'custom-marker',
        html: `
            <div style="
                background-color: ${color};
                width: 30px;
                height: 30px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                border: 3px solid #fff;
                box-shadow: 0 4px 8px rgba(0,0,0,0.3);
            ">
                <div style="
                    width: 10px;
                    height: 10px;
                    background: white;
                    border-radius: 50%;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%) rotate(45deg);
                "></div>
            </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30]
    });
};

const gymIcon = createCustomIcon('#6366f1');
const foodIcon = createCustomIcon('#10b981');
const coffeeIcon = createCustomIcon('#f59e0b');

const getIconByType = (type) => {
    switch (type) {
        case 'gym':
            return gymIcon;
        case 'food':
            return foodIcon;
        case 'coffee':
            return coffeeIcon;
        default:
            return gymIcon;
    }
};

// Component to handle map clicks
const MapClickHandler = ({ onMapClick }) => {
    useMapEvents({
        click: (e) => {
            onMapClick(e.latlng);
        },
    });
    return null;
};

const GISMap = ({ partners = [], onMapClick, center = [-6.9175, 107.6191], zoom = 13 }) => {
    const [mapCenter, setMapCenter] = useState(center);

    useEffect(() => {
        // If partners exist, center on the first partner or use Bandung as default
        if (partners.length > 0) {
            const firstPartner = partners[0];
            setMapCenter([
                firstPartner.location.coordinates[1],
                firstPartner.location.coordinates[0]
            ]);
        }
    }, [partners]);

    return (
        <div className="gis-map-wrapper">
            <MapContainer
                center={mapCenter}
                zoom={zoom}
                style={{ height: '500px', width: '100%', borderRadius: '12px' }}
                scrollWheelZoom={true}
            >
                {/* Dark mode tile layer */}
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {/* Map click handler */}
                {onMapClick && <MapClickHandler onMapClick={onMapClick} />}

                {/* Partner markers */}
                {partners.map((partner) => (
                    <Marker
                        key={partner._id}
                        position={[
                            partner.location.coordinates[1],
                            partner.location.coordinates[0]
                        ]}
                        icon={getIconByType(partner.type)}
                    >
                        <Popup className="custom-popup">
                            <div className="popup-content">
                                <h4>{partner.name}</h4>
                                <p className="popup-type">
                                    <span className={`badge badge-${partner.type}`}>
                                        {partner.type.toUpperCase()}
                                    </span>
                                </p>
                                <p className="popup-address">{partner.address}</p>
                                <p className="popup-reward">
                                    <strong>Reward:</strong> {partner.reward}
                                </p>
                                <p className="popup-coords">
                                    📍 {partner.location.coordinates[1].toFixed(6)}, {partner.location.coordinates[0].toFixed(6)}
                                </p>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default GISMap;
