import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase";

export const useFarmerLocation = (farmerId) => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchLocation = async () => {
    try {
      const docRef = doc(db, "users", farmerId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.lat && data.lng) {
          setLocation({ lat: data.lat, lng: data.lng });
        } else {
          console.warn("Lat/lng missing for farmer:", farmerId);
        }
      } else {
        console.warn("No such farmer found:", farmerId);
      }
    } catch (error) {
      console.error("Error fetching farmer location:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (farmerId) fetchLocation();
  }, [farmerId]);

  return { location, loading };
};

export default useFarmerLocation;
