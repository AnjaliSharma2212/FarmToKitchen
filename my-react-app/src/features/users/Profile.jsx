import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { ref, get, set, update } from "firebase/database";
import { database } from "../../services/firebase";
import { uploadToCloudinary } from "../../utils/uploadCloudinary";
import LoadingSpinner from "../../components/LoaderSpinner";

const ConsumerProfile = () => {
  const { uid } = useSelector((state) => state.auth); // assuming UID is in auth slice
  const [consumerData, setConsumerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    deliveryAddress: "",
    phone: "",
    photoURL: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const snapshot = await get(ref(database, `consumers/${uid}`));
        if (snapshot.exists()) {
          const data = snapshot.val();
          setConsumerData(data);
          setFormData(data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching consumer data:", error);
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

  const handleSave = async () => {
    try {
      await update(ref(database, `consumers/${uid}`), formData);
      setConsumerData(formData);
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
        Consumer Profile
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
          <label className="block text-sm font-medium">Delivery Address</label>
          <textarea
            name="deliveryAddress"
            className="input w-full"
            rows={2}
            value={formData.deliveryAddress}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>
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
                setFormData(consumerData);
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
export default ConsumerProfile;
