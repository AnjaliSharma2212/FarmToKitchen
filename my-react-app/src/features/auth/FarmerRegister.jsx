import React, { useState } from "react";
import { useSelector } from "react-redux";
import { ref, set } from "firebase/database";
import { database } from "../../services/firebase";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const FarmerRegistrationForm = () => {
  const { user } = useSelector((state) => state.auth); // Contains uid, name etc.
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    farmName: "",
    location: "",
    description: "",
    imageUrl: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", "x3nycw8l");

    try {
      setLoading(true);
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/de6xc8ig8/image/upload",
        {
          method: "POST",
          body: form,
        }
      );
      const data = await res.json();
      setFormData((prev) => ({ ...prev, imageUrl: data.secure_url }));
      toast.success("Image uploaded successfully");
    } catch (err) {
      toast.error("Image upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.uid) {
      toast.error("Please login first");
      return;
    }

    const farmerData = {
      ...formData,
      uid: user.uid,
    };

    try {
      setLoading(true);
      await set(ref(database, `farmers/${user.uid}`), farmerData);
      toast.success("Farmer profile saved successfully!");
      navigate("/farmer");
    } catch (error) {
      toast.error("Failed to save farmer profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-center text-green-700">
        Farmer Registration
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />
        <input
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />
        <input
          name="farmName"
          placeholder="Farm Name"
          value={formData.farmName}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />
        <input
          name="location"
          placeholder="Location (City, State)"
          value={formData.location}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />
        <textarea
          name="description"
          placeholder="About Your Farm"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className="w-full border px-4 py-2 rounded"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full border px-4 py-2 rounded"
        />
        {formData.imageUrl && (
          <img
            src={formData.imageUrl}
            alt="Farm Preview"
            className="w-full h-48 object-cover rounded border"
          />
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {loading ? "Saving..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default FarmerRegistrationForm;
