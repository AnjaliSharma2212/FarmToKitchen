import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-shadow.png",
});

const FarmMap = () => {
  const [farms, setFarms] = useState([]);

  useEffect(() => {
    const fetchFarms = async () => {
      const snapshot = await getDocs(collection(db, "users"));
      const farmList = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((u) => u.role === "farmer" && u.lat && u.lng);
      setFarms(farmList);
    };
    fetchFarms();
  }, []);

  return (
    <MapContainer
      center={[28.6, 77.2]}
      zoom={5}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {farms.map((farm) => (
        <Marker key={farm.id} position={[farm.lat, farm.lng]}>
          <Popup>
            <strong>{farm.name}</strong>
            <br />
            {farm.farmLocation || "Unknown"}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default FarmMap;
