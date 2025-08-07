import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../../services/firebase";
import { login } from "./authSlice";
import { uploadToCloudinary } from "../../utils/uploadCloudinary";
import { ref, set } from "firebase/database";
import { database } from "../../services/firebase";
import { toast } from "react-toastify"; // make sure you have react-toastify installed

const AuthForm = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "consumer",
    name: "",
    photoURL: "",
    lat: null,
    lng: null,
    farmLocation: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isNewUser, setIsNewUser] = useState(true); // toggle for login/signup

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      return toast.error("Geolocation is not supported by your browser");
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setForm((prev) => ({ ...prev, lat, lng }));

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
          );
          const data = await res.json();
          const address = data.display_name;

          setForm((prev) => ({
            ...prev,
            farmLocation: address,
          }));

          toast.success("Location captured successfully!");
        } catch (error) {
          toast.error("Failed to get full address. Coordinates will be used.");
          setForm((prev) => ({
            ...prev,
            farmLocation: `${lat}, ${lng}`,
          }));
        }
      },
      () => toast.error("Location permission denied")
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isNewUser) {
        // ✅ 1. Sign up new user
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          form.email,
          form.password
        );
        const user = userCredential.user;
        let photoURL = "";

        // ✅ 2. Store user in Firestore (for common info + role)
        await setDoc(doc(db, "users", user.uid), {
          email: form.email,
          role: form.role,
          name: form.name,
          photoURL,
          bio: "",
          createdAt: Date.now(),
          lat: form.lat,
          lng: form.lng,
          farmLocation: form.farmLocation,
        });

        // ✅ 3. Store additional consumer-specific info in Realtime Database
        if (form.role === "consumer") {
          await set(ref(database, `consumers/${user.uid}`), {
            name: form.name,
            email: form.email,
            deliveryAddress: "",
            phone: "",
            preferences: {},
            createdAt: Date.now(),
          });
        }

        // ✅ 4. Dispatch login & navigate
        dispatch(
          login({
            uid: user.uid,
            user: form.email,
            role: form.role,
            name: form.name,
          })
        );
        navigate(
          form.role === "farmer" ? "/register/farmer" : "/consumer/register"
        );
      } else {
        // ✅ Existing user login
        const userCredential = await signInWithEmailAndPassword(
          auth,
          form.email,
          form.password
        );
        const user = userCredential.user;

        const docSnap = await getDoc(doc(db, "users", user.uid));
        const userData = docSnap.data();

        dispatch(
          login({
            uid: user.uid,
            user: form.email,
            role: userData.role,
            name: userData.name,
            photoURL: userData.photoURL,
            bio: userData.bio || "",
          })
        );
        navigate(
          userData.role === "farmer" ? "/register/farmer" : "/consumer/register"
        );
      }
    } catch (error) {
      alert("Authentication failed: " + error.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col max-w-md m-5 mx-auto p-6 bg-white rounded-lg shadow-lg"
    >
      <h2 className="text-xl font-bold mb-4 text-center text-green-700">
        {isNewUser ? "Sign Up" : "Login"}
      </h2>

      <input
        type="text"
        placeholder="Full Name"
        className="input mb-2 w-full p-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition duration-200 bg-white placeholder-gray-500 text-gray-800"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        type="email"
        placeholder="Email"
        className="input mb-2 w-full p-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition duration-200 bg-white placeholder-gray-500 text-gray-800"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="input mb-2 w-full p-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition duration-200 bg-white placeholder-gray-500 text-gray-800"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />

      {isNewUser && (
        <select
          className="input mb-4 w-full p-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition duration-200 bg-white placeholder-gray-500 text-gray-800"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          defaultValue="consumer"
        >
          <option value="farmer">Farmer</option>
          <option value="consumer">Consumer</option>
        </select>
      )}

      {/* Location capture for farmers */}
      {isNewUser && form.role === "farmer" && (
        <div className="mb-4">
          <button
            type="button"
            onClick={handleGetLocation}
            className="bg-blue-500 text-white px-4 py-2 rounded mb-2"
          >
            📍 Get My Farm Location
          </button>
          {form.farmLocation && (
            <p className="text-sm text-gray-700 bg-green-100 p-2 rounded">
              Location: {form.farmLocation}
            </p>
          )}
        </div>
      )}

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded w-full"
      >
        {isNewUser ? "Create Account" : "Login"}
      </button>

      <p className="mt-4 text-center text-md">
        {isNewUser ? "Already have an account?" : "Don't have an account?"}{" "}
        <span
          onClick={() => setIsNewUser(!isNewUser)}
          className="text-blue-500 cursor-pointer text-md"
        >
          {isNewUser ? "Login here" : "Sign up here"}
        </span>
      </p>
    </form>
  );
};

export default AuthForm;
