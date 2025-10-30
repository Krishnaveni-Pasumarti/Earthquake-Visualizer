import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet marker icon issue in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function EarthquakeVisualizer() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const url =
          "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson";
        const response = await axios.get(url);
        setEarthquakes(response.data.features);
      } catch (err) {
        setError("Failed to load earthquake data");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);
<div style={{
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "10px"
}}>
  <h2 style={{ margin: "10px 0" }}>🌍 Earthquake Visualizer</h2>
  <p style={{ fontSize: "0.9rem", color: "#555" }}>
    Data from the USGS — updated every few minutes
  </p>
</div>
if (loading) {
  return <p style={{ textAlign: "center" }}>⏳ Loading recent earthquakes...</p>;
}

if (error) {
  return (
    <p style={{ color: "red", textAlign: "center" }}>
      ⚠️ Unable to load data. Please check your internet connection.
    </p>
  );
}

if (earthquakes.length === 0) {
  return <p style={{ textAlign: "center" }}>No earthquake data found for today.</p>;
}

//   if (loading) return <p>Loading recent earthquakes...</p>;
//   if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🌍 Earthquake Visualizer (Last 24 Hours)</h2>
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: "80vh", width: "100%", marginTop: "10px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {earthquakes.map((eq) => {
          const [lng, lat] = eq.geometry.coordinates;
          const { mag, place, time } = eq.properties;
          return (
            <Marker key={eq.id} position={[lat, lng]}>
              <Popup>
                <strong>{place}</strong>
                <br />
                Magnitude: {mag}
                <br />
                {new Date(time).toLocaleString()}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
