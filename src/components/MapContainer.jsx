import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapComponent = () => {
  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer center={[12.9716, 77.5946]} zoom={10} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        <Marker position={[12.9716, 77.5946]}>
          <Popup>Bangalore</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default MapComponent;
