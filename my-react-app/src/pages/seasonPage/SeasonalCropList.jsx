import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { db } from "../../services/firebase";
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import axios from "axios";
import { toast } from "react-toastify";

const SeasonalCropList = () => {
  const { user } = useSelector((state) => state.auth);
  const [crops, setCrops] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    cropName: "",
    price: "",
    location: "",
    season: "",
    available: true,
    imageUrl: "",
  });

  useEffect(() => {
    if (!user?.uid) return;
    const q = query(
      collection(db, "seasonalCrops"),
      where("farmerId", "==", user.uid)
    );
    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCrops(data);
    });

    return () => unsub();
  }, [user]);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "seasonalCrops", id));
      toast.success("Crop deleted");
    } catch (err) {
      toast.error("Error deleting crop");
    }
  };

  const handleEdit = (crop) => {
    setEditingId(crop.id);
    setEditForm({ ...crop });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateDoc(doc(db, "seasonalCrops", editingId), editForm);
      toast.success("Crop updated");
      setEditingId(null);
    } catch (err) {
      toast.error("Update failed");
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "x3nycw8l"); // Replace with your Cloudinary upload preset

    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/de6xc8ig8/image/upload", // Replace with your Cloudinary cloud name
        formData
      );
      setEditForm((prev) => ({ ...prev, imageUrl: response.data.secure_url }));
    } catch (error) {
      toast.error("Image upload failed");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-green-700 mb-4">
        Your Seasonal Crops
      </h2>
      {crops.length === 0 && <p>No crops found.</p>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {crops.map((crop) =>
          editingId === crop.id ? (
            <form
              key={crop.id}
              onSubmit={handleUpdate}
              className="p-4 border rounded bg-white shadow"
            >
              <input
                type="text"
                value={editForm.cropName}
                onChange={(e) =>
                  setEditForm({ ...editForm, cropName: e.target.value })
                }
                className="w-full p-2 border mb-2"
              />
              <input
                type="text"
                value={editForm.price}
                onChange={(e) =>
                  setEditForm({ ...editForm, price: e.target.value })
                }
                className="w-full p-2 border mb-2"
              />
              <input
                type="text"
                value={editForm.location}
                onChange={(e) =>
                  setEditForm({ ...editForm, location: e.target.value })
                }
                className="w-full p-2 border mb-2"
              />
              <select
                value={editForm.season}
                onChange={(e) =>
                  setEditForm({ ...editForm, season: e.target.value })
                }
                className="w-full p-2 border mb-2"
              >
                <option value="Spring">Spring</option>
                <option value="Summer">Summer</option>
                <option value="Autumn">Autumn</option>
                <option value="Winter">Winter</option>
              </select>
              <input
                type="file"
                onChange={handleImageUpload}
                className="mb-2"
              />
              {editForm.imageUrl && (
                <img
                  src={editForm.imageUrl}
                  alt="Crop"
                  className="h-32 object-cover mb-2"
                />
              )}
              <label className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  checked={editForm.available}
                  onChange={(e) =>
                    setEditForm({ ...editForm, available: e.target.checked })
                  }
                />
                Available
              </label>
              <div className="mt-2 flex gap-2">
                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="bg-gray-400 text-white px-4 py-1 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div
              key={crop.id}
              className="p-4 border rounded bg-white shadow flex flex-col"
            >
              <img
                src={crop.imageUrl}
                alt={crop.cropName}
                className="h-40 object-cover mb-2 rounded"
              />
              <h3 className="text-xl font-semibold text-green-800">
                {crop.cropName}
              </h3>
              <p>Price: ₹{crop.price}</p>
              <p>Location: {crop.location}</p>
              <p>Season: {crop.season}</p>
              <p>{crop.available ? "Available" : "Out of Stock"}</p>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => handleEdit(crop)}
                  className="text-sm bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(crop.id)}
                  className="text-sm bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default SeasonalCropList;
