import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase";
import { getDistance } from "../utils/getDistance";

const NearbyProducts = () => {
  const [nearbyProducts, setNearbyProducts] = useState([]);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setUserLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude });
    });
  }, []);

  useEffect(() => {
    if (!userLocation) return;

    const fetchNearby = async () => {
      const productSnap = await getDocs(collection(db, "products"));
      const products = [];

      productSnap.forEach((doc) => {
        const data = doc.data();
        const farmerLoc = data.location;

        if (farmerLoc) {
          const dist = getDistance(
            userLocation.lat,
            userLocation.lon,
            farmerLoc.lat,
            farmerLoc.lon
          );

          if (dist <= 50) {
            products.push({ id: doc.id, ...data, distance: dist });
          }
        }
      });

      setNearbyProducts(products);
    };

    fetchNearby();
  }, [userLocation]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3">Nearby Farm Products</h2>
      {nearbyProducts.length === 0 ? (
        <p>No nearby products found within 50 km.</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {nearbyProducts.map((prod) => (
            <li key={prod.id} className="border p-3 rounded-xl shadow-md">
              <h3 className="text-lg font-bold">{prod.name}</h3>
              <p>Distance: {prod.distance.toFixed(2)} km</p>
              <p>Price: ₹{prod.price}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NearbyProducts;
