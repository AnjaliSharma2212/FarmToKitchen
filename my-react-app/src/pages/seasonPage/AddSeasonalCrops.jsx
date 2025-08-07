import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";
import { addSeasonalCrop, fetchSeasonalCrops } from "./cropsSlice";

const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/de6xc8ig8/image/upload";
const UPLOAD_PRESET = "x3nycw8l";

const AddSeasonalCrop = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [cropformData, setCropFormData] = useState({
    cropName: "",
    description: "",
    season: "",
    price: "",
    quantity: "",
    unit: "kg",
    harvestDate: "",
    location: "",
    available: true,
    isOrganic: false,
    imageUrl: "",
  });

  const [adding, setAdding] = useState(false);

  const handleImageUpload = async (file) => {
    setAdding(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await axios.post(CLOUDINARY_URL, formData);
      setCropFormData((prev) => ({ ...prev, imageUrl: res.data.secure_url }));
      toast.success("Image uploaded");
    } catch (err) {
      toast.error("Image upload failed");
    } finally {
      setAdding(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCropFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cropData = {
      ...cropformData,
      farmerId: user.uid,
      timestamp: Date.now(),
    };

    try {
      await dispatch(addSeasonalCrop(cropData)).unwrap();
      dispatch(fetchSeasonalCrops());
      toast.success("Crop added successfully!");

      // Reset form
      setCropFormData({
        cropName: "",
        description: "",
        season: "",
        price: "",
        quantity: "",
        unit: "kg",
        harvestDate: "",
        location: "",
        available: true,
        isOrganic: false,
        imageUrl: "",
      });
    } catch (err) {
      toast.error("Failed to add crop");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold text-green-800 mb-4">
        🌾 Add Seasonal Crop
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="cropName"
          placeholder="Crop Name"
          value={cropformData.cropName}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <textarea
          name="description"
          placeholder="Description (organic, usage, etc.)"
          value={cropformData.description}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <select
          name="season"
          value={cropformData.season}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">Select Season</option>
          <option value="Spring">Spring</option>
          <option value="Summer">Summer</option>
          <option value="Autumn">Autumn</option>
          <option value="Winter">Winter</option>
        </select>

        <div className="flex gap-4">
          <input
            type="number"
            name="price"
            placeholder="Price per unit"
            value={cropformData.price}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={cropformData.quantity}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        <select
          name="unit"
          value={cropformData.unit}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="kg">Kg</option>
          <option value="bundle">Bundle</option>
          <option value="piece">Piece</option>
        </select>

        <input
          type="date"
          name="harvestDate"
          value={cropformData.harvestDate}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={cropformData.location}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="available"
              checked={cropformData.available}
              onChange={handleChange}
            />
            Available
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isOrganic"
              checked={cropformData.isOrganic}
              onChange={handleChange}
            />
            Organic Crop
          </label>
        </div>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleImageUpload(e.target.files[0])}
          className="w-full border p-2 rounded"
        />

        {cropformData.imageUrl && (
          <img
            src={cropformData.imageUrl}
            alt="Preview"
            className="h-32 w-full object-cover rounded"
          />
        )}

        <button
          disabled={adding}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
        >
          {adding ? "Uploading..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default AddSeasonalCrop;
