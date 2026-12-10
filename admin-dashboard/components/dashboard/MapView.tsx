import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix marker icon
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});


L.Marker.prototype.options.icon = DefaultIcon;
interface locationProps {
  address: string;
  location: {
    type: string;
    coordinates: number[];
  };
}


const MapView = ({ location }: locationProps) => {


  const longitude = location.location.coordinates[0];
  const latitude = location.location.coordinates[1];

  return (
    <MapContainer
      center={[latitude, longitude]}
      zoom={15}
      style={{ height: "400px", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[latitude, longitude]}>
        <Popup>{location.address}</Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapView;
