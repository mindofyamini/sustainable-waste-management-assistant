import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import styles from './MapComponent.module.css';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapComponent = ({ centers }) => {
  return (
    <div className={styles.mapContainer}>
      {/* Set default center and zoom */}
      <MapContainer center={[40.7128, -74.0060]} zoom={12} className={styles.map}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {centers.map(center => (
          <Marker key={center.id} position={[center.lat, center.lng]}>
            <Popup className={styles.customPopup}>
              <div className={styles.popupContent}>
                <h3 className={styles.centerName}>{center.name}</h3>
                <div className={styles.infoRow}>
                  <strong>Address:</strong> <span>{center.address}</span>
                </div>
                <div className={styles.infoRow}>
                  <strong>Phone:</strong> <span>{center.phone}</span>
                </div>
                <div className={styles.infoRow}>
                  <strong>Hours:</strong> <span>{center.hours}</span>
                </div>
                <div className={styles.infoRow}>
                  <strong>Accepts:</strong> 
                  <div className={styles.badgeContainer}>
                    {center.types.map((type, idx) => (
                      <span key={idx} className={styles.typeBadge}>{type}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
