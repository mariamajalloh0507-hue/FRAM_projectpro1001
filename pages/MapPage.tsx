import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import farms from "../src/data/farms.json";

type Farm = {
  id: string;
  name: string;
  lat: number;
  lng: number;
};

export default function MapPage() {
  const list = farms as Farm[];

  const center: LatLngExpression = [60.472, 8.4689];

  return (
    <main className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">Partner farms</h1>
        <p className="pageSubtitle">Find where our farms are located</p>
      </header>

      <div style={{ padding: "0 16px 24px" }}>
        <div className="mapBox">
          <MapContainer center={center} zoom={5} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {list.map((farm) => {
              const pos: LatLngExpression = [farm.lat, farm.lng];
              return (
                <Marker key={farm.id} position={pos}>
                  <Popup>{farm.name}</Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </div>
    </main>
  );
}