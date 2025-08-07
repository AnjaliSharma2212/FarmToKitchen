import React, { useEffect, useState } from "react";

import { db } from "../../services/firebase";
import { collection, onSnapshot } from "firebase/firestore";

const SeasonalCropsDisplay = () => {
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "seasonalCrops"),
      (snapshot) => {
        const cropsList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCrops(cropsList);
      }
    );

    return () => unsubscribe(); // Clean up the listener on unmount
  }, []);

  return (
    <section className="py-10 px-4">
      <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">
        Available Seasonal Crops
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {crops.map((crop, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg border"
          >
            <h3 className="text-xl font-semibold text-green-800">
              {crop.cropName}
            </h3>
            <p className="text-gray-600">Season: {crop.season}</p>
            <p className="text-gray-600">Location: {crop.location}</p>
            <p className="text-gray-600">Price: ₹{crop.price}</p>
            <p className="text-sm mt-2 font-medium text-green-700">
              {crop.available ? "Available" : "Out of Stock"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SeasonalCropsDisplay;
