import { configureStore } from "@reduxjs/toolkit";
import toastReducer from "../features/toast/toastSlice";
import authReducer from "../features/auth/authSlice";
import userReducer from "../features/users/userSlice";
import productReducer from "../features/products/productSlice";
import cropReducer from "../pages/seasonPage/cropsSlice";
import orderReducer from "../features/products/productSlice";
import cartSlice from "../features/addToCart/cartSlice";
import categoryReducer from "../features/category/categorySlice";
import weatherReducer from "../weatherSlice/weatherSlice";
import wishlistSlice from "../wishlist/wishlistSlice";
export const store = configureStore({
  reducer: {
    toast: toastReducer,
    auth: authReducer,
    users: userReducer,
    product: productReducer,
    crops: cropReducer,
    category: categoryReducer,
    orders: orderReducer,
    cart: cartSlice,
    weather: weatherReducer,
    wishlist: wishlistSlice,
  },
});
