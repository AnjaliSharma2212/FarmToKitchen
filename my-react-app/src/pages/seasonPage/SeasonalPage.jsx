import React, { useEffect, useState } from "react";
import { ref, onValue, update } from "firebase/database";
import { useSelector } from "react-redux";
import { database } from "../../services/firebase";
import { motion } from "framer-motion";
import Modal from "./Modal";

const getSeason = () => {
  const month = new Date().getMonth() + 1;
  if ([12, 1, 2].includes(month)) return "Winter";
  if ([3, 4, 5].includes(month)) return "Spring";
  if ([6, 7, 8].includes(month)) return "Summer";
  if ([9, 10, 11].includes(month)) return "Autumn";
  return "Unknown";
};

const SeasonalCrops = () => {
  const [crops, setCrops] = useState([]);
  const [locationFilter, setLocationFilter] = useState("");
  const [sortBy, setSortBy] = useState("priceAsc");
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [editingCrop, setEditingCrop] = useState(null);
  const { user } = useSelector((state) => state.auth);
  const season = getSeason();

  useEffect(() => {
    const cropsRef = ref(database, "seasonalCrops/");
    onValue(cropsRef, (snapshot) => {
      const data = snapshot.val() || {};
      let cropList = Object.entries(data)
        .map(([id, crop]) => ({ id, ...crop }))
        .filter((crop) => crop.season === season && crop.available);

      // Apply location filter
      if (locationFilter) {
        cropList = cropList.filter((crop) =>
          crop.location?.toLowerCase().includes(locationFilter.toLowerCase())
        );
      }

      // Sort by price
      cropList.sort((a, b) =>
        sortBy === "priceAsc"
          ? parseFloat(a.price) - parseFloat(b.price)
          : parseFloat(b.price) - parseFloat(a.price)
      );

      setCrops(cropList);
    });
  }, [season, locationFilter, sortBy]);

  const handleEditSave = async () => {
    await update(ref(database, `seasonalCrops/${editingCrop.id}`), {
      cropName: editingCrop.cropName,
      price: editingCrop.price,
      location: editingCrop.location,
    });
    setEditingCrop(null);
  };

  const handleDisableCrop = async (id) => {
    await update(ref(database, `seasonalCrops/${id}`), {
      available: false,
    });
  };

  return (
    <motion.section
      className="bg-green-50 py-12 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
        Seasonal Picks: {season} Crops
      </h2>

      <div className="flex flex-wrap gap-4 justify-center mb-6">
        <input
          type="text"
          placeholder="Filter by location"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="border rounded px-4 py-2"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded px-4 py-2"
        >
          <option value="priceAsc">Price Low to High</option>
          <option value="priceDesc">Price High to Low</option>
        </select>
      </div>

      {crops.length > 0 ? (
        <div className="grid md:grid-cols-3 text-center gap-6 max-w-xl mx-auto">
          {crops.map((crop) => (
            <div
              key={crop.id}
              className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition"
            >
              <img
                src={
                  crop.imageUrl ||
                  "https://via.placeholder.com/300x200?text=No+Image"
                }
                alt={crop.cropName}
                className="w-20 h-20 object-cover flex jutstify-center align-center p-2 rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold text-green-800 mb-1">
                {crop.cropName}
              </h3>
              <p className="text-sm text-gray-600">
                ₹{crop.price} | {crop.location}
              </p>
              <button
                onClick={() => setSelectedCrop(crop)}
                className="bg-green-600 text-white px-3 py-1 rounded mt-3 text-sm"
              >
                View More
              </button>

              {user?.uid === crop.farmerId && (
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => setEditingCrop(crop)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDisableCrop(crop.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Disable
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">
          No crops available for {season}.
        </p>
      )}

      {/* View More Modal */}
      {selectedCrop && (
        <Modal
          onClose={() => setSelectedCrop(null)}
          title={selectedCrop.cropName}
        >
          <img
            src={selectedCrop.imageUrl}
            alt={selectedCrop.cropName}
            className="w-full rounded-md mb-4"
          />
          <p>
            <strong>Location:</strong> {selectedCrop.location}
          </p>
          <p>
            <strong>Price:</strong> ₹{selectedCrop.price}
          </p>
          <p>
            <strong>Season:</strong> {selectedCrop.season}
          </p>
        </Modal>
      )}

      {/* Edit Crop Modal */}
      {editingCrop && (
        <Modal onClose={() => setEditingCrop(null)} title="Edit Crop">
          <div className="space-y-4">
            <input
              value={editingCrop.cropName}
              onChange={(e) =>
                setEditingCrop({ ...editingCrop, cropName: e.target.value })
              }
              className="w-full border px-3 py-2 rounded"
              placeholder="Crop Name"
            />
            <input
              value={editingCrop.price}
              onChange={(e) =>
                setEditingCrop({ ...editingCrop, price: e.target.value })
              }
              className="w-full border px-3 py-2 rounded"
              placeholder="Price"
            />
            <input
              value={editingCrop.location}
              onChange={(e) =>
                setEditingCrop({ ...editingCrop, location: e.target.value })
              }
              className="w-full border px-3 py-2 rounded"
              placeholder="Location"
            />
            <button
              onClick={handleEditSave}
              className="bg-green-700 text-white px-4 py-2 rounded"
            >
              Save Changes
            </button>
          </div>
        </Modal>
      )}
    </motion.section>
  );
};

export default SeasonalCrops;
