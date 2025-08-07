// src/components/FarmerProfile.jsx
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { ref, get, update } from "firebase/database";
import { database } from "../../services/firebase";
import { uploadToCloudinary } from "../../utils/uploadCloudinary";
import LoadingSpinner from "../../components/LoaderSpinner";

const FarmerProfile = () => {
  const { uid } = useSelector((state) => state.auth);
  const [farmerData, setFarmerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    farmLocation: "",
    bio: "",
    photoURL: "",
    location: {
      latitude: null,
      longitude: null,
      city: "",
    },
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const snapshot = await get(ref(database, `farmers/${uid}`));
        if (snapshot.exists()) {
          const data = snapshot.val();
          setFarmerData(data);
          setFormData(data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching farmer data:", error);
        setLoading(false);
      }
    };

    fetchProfile();
  }, [uid]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = await uploadToCloudinary(file);
    setFormData({ ...formData, photoURL: url });
  };

  const handleLocationFetch = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        // Reverse Geocode with OpenWeatherMap
        try {
          const geoRes = await fetch(
            `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lng}&limit=1&appid=YOUR_OPENWEATHER_API_KEY`
          );
          const [geoData] = await geoRes.json();

          setFormData((prev) => ({
            ...prev,
            location: {
              latitude: lat,
              longitude: lng,
              city: geoData?.name || "Unknown",
            },
          }));
        } catch (err) {
          console.error("Geocoding failed", err);
          alert("Failed to fetch city name.");
        }
      },
      (err) => {
        console.error(err);
        alert("Location fetch failed");
      }
    );
  };

  const handleSave = async () => {
    try {
      await update(ref(database, `farmers/${uid}`), formData);
      setFarmerData(formData);
      setEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Update failed");
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-md rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-4 text-center text-green-700">
        Farmer Profile
      </h2>

      <div className="flex flex-col items-center mb-4">
        <img
          src={formData.photoURL || "https://via.placeholder.com/100"}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover mb-2"
        />
        {editing && (
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="text-sm"
          />
        )}
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium">Full Name</label>
          <input
            type="text"
            name="name"
            className="input w-full"
            value={formData.name}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            className="input w-full"
            value={formData.email}
            disabled
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Phone Number</label>
          <input
            type="tel"
            name="phone"
            className="input w-full"
            value={formData.phone}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Farm Location</label>
          <input
            type="text"
            name="farmLocation"
            className="input w-full"
            value={formData.farmLocation}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Bio</label>
          <textarea
            name="bio"
            className="input w-full"
            rows={2}
            value={formData.bio}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>

        {editing && (
          <div>
            <label className="block text-sm font-medium">📍 Location</label>
            <p className="text-sm mb-1">
              {formData.location.city
                ? `${
                    formData.location.city
                  } (${formData.location.latitude.toFixed(
                    2
                  )}, ${formData.location.longitude.toFixed(2)})`
                : "Not set"}
            </p>
            <button
              onClick={handleLocationFetch}
              className="bg-yellow-500 text-white px-3 py-1 rounded text-sm"
            >
              Set Current Location
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 text-center">
        {editing ? (
          <>
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-4 py-2 rounded mr-2"
            >
              Save
            </button>
            <button
              onClick={() => {
                setFormData(farmerData);
                setEditing(false);
              }}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
};

export default FarmerProfile;
