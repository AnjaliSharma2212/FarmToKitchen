import { useEffect, useState } from "react";
import { ref, get, update } from "firebase/database";
import { database } from "../../services/firebase";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ConsumerProfileForm = () => {
  const { uid } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    deliveryAddress: "",
    phone: "",
    preferences: {
      vegetarian: false,
      likesSpicy: false,
    },
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const snapshot = await get(ref(database, `consumers/${uid}`));
        if (snapshot.exists()) {
          setForm((prev) => ({
            ...prev,
            ...snapshot.val(),
            preferences: {
              ...prev.preferences,
              ...(snapshot.val().preferences || {}),
            },
          }));
        }
      } catch (err) {
        toast.error("Failed to fetch profile");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (uid) fetchProfile();
  }, [uid]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name in form.preferences) {
      setForm((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [name]: type === "checkbox" ? checked : value,
        },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await update(ref(database, `consumers/${uid}`), form);
      toast.success("Profile updated!");
      navigate("/consumer");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Profile update failed.");
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-6">
      <input
        type="text"
        name="deliveryAddress"
        placeholder="Delivery Address"
        value={form.deliveryAddress}
        onChange={handleChange}
        className="input mb-3 w-full border border-gray-300 p-2 rounded"
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        className="input mb-3 w-full border border-gray-300 p-2 rounded"
      />

      <div className="flex items-center mb-2 gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="vegetarian"
            checked={form.preferences.vegetarian}
            onChange={handleChange}
          />
          Vegetarian
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="likesSpicy"
            checked={form.preferences.likesSpicy}
            onChange={handleChange}
          />
          Likes Spicy
        </label>
      </div>

      <div className="flex justify-between">
        <button
          type="submit"
          className="mt-4 px-4 py-2 bg-green-600 text-white rounded"
        >
          Save Profile
        </button>
        <button
          type="button"
          onClick={() => navigate("/consumer")}
          className="mt-4 px-4 py-2 bg-gray-500 text-white rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ConsumerProfileForm;
