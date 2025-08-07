import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Upload, Leaf, PlusCircle, Package, Bell } from "lucide-react";
import ProductForm from "../../features/products/ProductForm";
import ProductList from "../../features/products/ProductList";
import AddSeasonalCrop from "../seasonPage/AddSeasonalCrops";
import AddCategoryForm from "../../features/category/AddCategoryForm";
import FarmerNotifications from "./FarmerNotificationPanel";
import WeatherAlerts from "../../components/WeatherAlerts";
import { useFarmerLocation } from "../../hooks/useFarmerLocation";
import WeatherSection from "../../weatherSlice/WeatherSection";
import { getWeatherWarning } from "../../weatherSlice/weatherWarning";
import LoadingSpinner from "../../components/LoaderSpinner";
import { fetchWeatherAlerts } from "../../services/weatherApi";
import FarmerChatBox from "../../chat/FarmerChatBox";

const FarmerDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState(null);
  const { userProfile } = useSelector((state) => state.auth);
  const [weatherAlert, setWeatherAlert] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(true); // For location loading state
  const tabs = [
    { key: "crops", label: "Add Crops", icon: Leaf },
    { key: "category", label: "Add Category", icon: PlusCircle },
    { key: "product", label: "Add Product", icon: Package },
    { key: "notifications", label: "Notifications", icon: Bell },
  ];
  const { location, loading } = useFarmerLocation(user?.uid);

  const [weatherData, setWeatherData] = useState(null);

  // useEffect(() => {
  //   if (user?.lat && user?.lng) {
  //     fetchWeatherAlerts(user.lat, user.lng)
  //       .then(setWeatherData)
  //       .catch((err) => console.error("Weather fetch error:", err));
  //   }
  // }, [user]);

  useEffect(() => {
    const { lat, lng } = user;
    const lon = lng; // ✅ Rename to match expected param name
    if (lat && lon) {
      fetchWeatherAlerts(lat, lon)
        .then(setWeatherData)
        .catch((err) => console.error("Weather fetch error:", err));
    }
  }, [user]);

  useEffect(() => {
    if (location?.lat && location?.lng) {
      setLoadingLocation(true);
      getWeatherWarning(location.lat, location.lng)
        .then(setWeatherAlert)
        .finally(() => setLoadingLocation(false));
    }
  }, [location]);

  const handleTabClick = (tabKey) => {
    setActiveTab((prevTab) => (prevTab === tabKey ? null : tabKey));
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-green-800 flex items-center gap-2">
        <Upload className="w-6 h-6" />
        Your Farm Products
      </h2>

      <div className="dashboard">
        <h1 className="text-2xl font-bold mb-4">Welcome, {user.name}</h1>
        {loadingLocation ? (
          <LoadingSpinner />
        ) : location ? (
          <WeatherSection location={location} />
        ) : (
          <p className="text-red-600">⚠️ Location not found.</p>
        )}
        {location && <WeatherAlerts location={location} />}
      </div>
      {weatherAlert && weatherData && (
        <div className="bg-yellow-100 text-yellow-800 p-3 rounded shadow mb-4">
          <p>{weatherAlert}</p> {/* this should be a string, not object */}
          <div>
            <p>Temperature: {weatherData?.temperature ?? "N/A"}°C</p>
            {weatherData?.warning && (
              <div className="text-red-600 font-semibold mt-1">
                ⚠️ {weatherData.warning}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-3 mb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => handleTabClick(tab.key)}
              className={`flex items-center gap-2 px-3 py-2 rounded transition-all duration-200 text-sm sm:text-base border
                ${
                  isActive
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-green-800 border-green-600"
                }
                hover:shadow-md hover:bg-green-700 hover:text-white`}
            >
              <Icon className="w-4 h-4" />
              {isActive && <span>{tab.label}</span>}
            </button>
          );
        })}
      </div>

      {/* Conditional Form Panel */}
      {activeTab && (
        <div className=" flex justify-center gap-3 mb-4 bg-white space-y-6 p-4 md:p-6 sm:p-2 rounded shadow-md w-full max-w-4xl mx-auto mt-4">
          {activeTab === "crops" && <AddSeasonalCrop user={user} />}
          {activeTab === "category" && <AddCategoryForm user={user} />}
          {activeTab === "product" && <ProductForm user={user} />}
          {activeTab === "notifications" && <FarmerNotifications />}

          <div>
            <button
              onClick={() => setActiveTab(null)}
              className="mt-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Product List */}
      <div className="mt-6">
        <ProductList role="farmer" />
      </div>
    </div>
  );
};

export default FarmerDashboard;
