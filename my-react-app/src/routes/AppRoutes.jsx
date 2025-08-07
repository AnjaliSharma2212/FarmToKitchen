import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/Home";
import FarmerDashboard from "../pages/Dashboard/FarmerDashboard";
import ConsumerDashboard from "../pages/Dashboard/ConsumerDashboard";
import MainDashboard from "../pages/Dashboard/MainDashboard";
import AuthForm from "../features/auth/AuthForm";
import ProtectedRoute from "./PrivateRoutes";
import Navbar from "../components/NavBar";
import ProfilePage from "../features/users/Profile";
import Wishlist from "../components/Wishlist";

import AddSeasonalCrop from "../pages/seasonPage/AddSeasonalCrops";
import CategoryManager from "../features/category/AddCategoryForm";
import FarmerRegistrationForm from "../features/auth/FarmerRegister";
import ConsumerProfileForm from "../features/auth/ConsumerDetails";
import FarmerProfile from "../features/users/FarmerProfile";

import CartPage from "../features/addToCart/CartPage";

import ProductDetail from "../features/products/ProductDetails";

import MyOrders from "../pages/Orders/OrderHistory";
import AllUsers from "../pages/TotalUsers/AllUsers";

import FarmerOrderPage from "../pages/Dashboard/FarmerOrderPage";
import WishlistPage from "../wishlist/WishPage";
import FarmerChatBox from "../chat/FarmerChatBox";

const AppRouter = () => (
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth" element={<AuthForm />} />
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={["farmer", "consumer"]}>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute allowedRoles={["consumer"]}>
            <MyOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/users"
        element={
          <ProtectedRoute allowedRoles={["farmer"]}>
            <AllUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manage-categories"
        element={
          <ProtectedRoute allowedRoles={["farmer"]}>
            <CategoryManager />
          </ProtectedRoute>
        }
      />

      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/dashboard" element={<MainDashboard />} />
      <Route
        path="/farmer"
        element={
          <ProtectedRoute allowedRoles={["farmer"]}>
            <FarmerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/addcrops"
        element={
          <ProtectedRoute allowedRoles={["farmer"]}>
            <AddSeasonalCrop />
          </ProtectedRoute>
        }
      />
      <Route
        path="/product/:id"
        element={
          <ProtectedRoute allowedRoles={["consumer"]}>
            <ProductDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/:farmerUid"
        element={
          <ProtectedRoute allowedRoles={["farmer"]}>
            <FarmerChatBox />
          </ProtectedRoute>
        }
      />

      <Route
        path="/wishlist"
        element={
          <ProtectedRoute allowedRoles={["consumer"]}>
            <WishlistPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/consumer"
        element={
          <ProtectedRoute allowedRoles={["consumer"]}>
            <ConsumerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/wishlist"
        element={
          <ProtectedRoute allowedRoles={["consumer"]}>
            <Wishlist />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <ProtectedRoute allowedRoles={["consumer"]}>
            <CartPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/profile"
        element={
          <ProtectedRoute allowedRoles={["farmer"]}>
            <FarmerProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/register/farmer"
        element={
          <ProtectedRoute allowedRoles={["farmer"]}>
            <FarmerRegistrationForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/orders"
        element={
          <ProtectedRoute allowedRoles={["farmer"]}>
            <FarmerOrderPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/consumer/register"
        element={
          <ProtectedRoute allowedRoles={["consumer"]}>
            <ConsumerProfileForm />
          </ProtectedRoute>
        }
      />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
