import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import {
  ShoppingCart,
  LogOut,
  Leaf,
  Truck,
  Users,
  Store,
  BarChart3,
  Sprout,
  Contact,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import SeasonalCrops from "./seasonPage/SeasonalPage";
import SeasonalCropsDisplay from "./seasonPage/SeasonalCropsDisplay";
import SeasonalCropList from "./seasonPage/SeasonalCropList";

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, role } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth");
  };

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <motion.section
        className="bg-green-100 text-center py-20 px-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
          Farm-to-Table Made Easy
        </h1>
        <p className="text-lg md:text-xl text-green-700 mb-6">
          Support local farmers. Eat fresh. Live sustainably.
        </p>
        <div className="flex justify-center gap-4">
          {!user ? (
            <>
              <Link
                to="/dashboard"
                className="bg-green-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition"
              >
                <ShoppingCart size={18} /> Shop Now
              </Link>
              <Link
                to="/register/farmer"
                className="border border-green-600 text-green-600 px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600 hover:text-white transition"
              >
                <Store size={18} /> Join as Farmer
              </Link>
            </>
          ) : (
            <>
              <Link
                to={role === "farmer" ? "/farmer" : "/consumer"}
                className="bg-green-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition"
              >
                <BarChart3 size={18} /> Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="border border-green-600 text-green-600 px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600 hover:text-white transition"
              >
                <LogOut size={18} /> Logout
              </button>
            </>
          )}
        </div>
      </motion.section>

      {/* Seasonal Crops */}
      <SeasonalCrops />

      {/* Registration Options */}
      <motion.div
        className="bg-white p-6 md:p-12 rounded-lg shadow-lg my-10 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl font-bold text-green-700 mb-6 text-center underline underline-offset-4 decoration-green-500">
          Registration Options
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border p-6 rounded-lg hover:shadow-xl transition duration-300 bg-green-50">
            <h3 className="text-xl font-semibold text-green-800 mb-2">
              For Farmers 🌾
            </h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Register with farm name and location</li>
              <li>Select types of produce offered</li>
              <li>Provide contact information for customers</li>
              <li>Upload farm images and certifications</li>
            </ul>
          </div>
          <div className="border p-6 rounded-lg hover:shadow-xl transition duration-300 bg-green-50">
            <h3 className="text-xl font-semibold text-green-800 mb-2">
              For Consumers 🛒
            </h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Create a profile with name & email</li>
              <li>Set your delivery address</li>
              <li>Indicate food preferences (e.g., organic, seasonal)</li>
              <li>Track orders and wishlist favorite produce</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Features Section */}
      <motion.section
        className="py-16 bg-white px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl text-center font-semibold mb-10 text-green-800">
          Why Choose Us?
        </h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {[Leaf, ShoppingCart, Users, Truck].map((Icon, idx) => (
            <motion.div
              key={idx}
              className="bg-green-50 p-6 rounded-xl shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.05 }}
            >
              <Icon size={36} className="mx-auto text-green-600 mb-3" />
              <h3 className="text-xl font-bold text-green-700 mb-2">
                {
                  [
                    "Fresh & Organic",
                    "Easy Shopping",
                    "Support Local",
                    "Fast Delivery",
                  ][idx]
                }
              </h3>
              <p className="text-gray-600">
                {
                  [
                    "Sourced straight from local farms",
                    "User-friendly browsing and orders",
                    "Empowering local agriculture",
                    "Freshness delivered at your door",
                  ][idx]
                }
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section
        className="bg-gray-100 py-16 px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl text-center font-semibold mb-10 text-green-800">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[Sprout, ShoppingCart, Truck].map((Icon, idx) => (
            <motion.div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.05 }}
            >
              <Icon size={36} className="mx-auto text-green-600 mb-3" />
              <h3 className="text-xl font-bold text-green-700 mb-2">
                {
                  [
                    "Browse or List Products",
                    "Place Orders",
                    "Pick-up or Delivery",
                  ][idx]
                }
              </h3>
              <p className="text-gray-600">
                {
                  [
                    "Consumers browse listings. Farmers post their harvest.",
                    "Secure checkout and easy payment.",
                    "Get your food fresh and fast.",
                  ][idx]
                }
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section
        className="bg-white py-16 px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl text-center font-semibold mb-10 text-green-800">
          What People Are Saying
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {["Ravi, Farmer", "Neha, Consumer"].map((name, idx) => (
            <motion.div
              key={idx}
              className="bg-green-50 p-6 rounded-xl shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.03 }}
            >
              <MessageCircle size={32} className="text-green-600 mb-4" />
              <p className="italic text-gray-700 mb-4">
                “
                {
                  [
                    "Thanks to this platform, I reach more customers without middlemen!",
                    "I love getting fresh veggies straight from the farm.",
                  ][idx]
                }
                ”
              </p>
              <p className="text-green-800 font-semibold">— {name}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="bg-amber-100 py-16 text-center px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-green-900 mb-4">
          Join the Local Food Movement
        </h2>
        <p className="text-lg text-green-700 mb-6">
          Whether you're a farmer or a conscious consumer — start your journey
          today.
        </p>
        <Link
          to="/auth"
          className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-green-700 flex items-center gap-2 justify-center w-fit mx-auto"
        >
          <Store size={20} /> Get Started
        </Link>
      </motion.section>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Farm-to-Table. All rights reserved.
        </p>
        <div className="mt-2 space-x-4 text-sm flex justify-center gap-4">
          <Link to="/about" className="hover:underline flex items-center gap-1">
            <Users size={14} /> About
          </Link>
          <Link
            to="/contact"
            className="hover:underline flex items-center gap-1"
          >
            <Contact size={14} /> Contact
          </Link>
          <Link to="/terms" className="hover:underline flex items-center gap-1">
            <ShieldCheck size={14} /> Terms
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
