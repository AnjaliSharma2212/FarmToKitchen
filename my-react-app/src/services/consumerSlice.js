// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { ref, onValue, set, push, get } from "firebase/database";
// import { database } from "../services/firebase";

// // Fetch wishlist
// export const fetchWishlist = createAsyncThunk(
//   "consumer/fetchWishlist",
//   async (uid) => {
//     const snap = await get(ref(database, `wishlists/${uid}`));
//     const data = snap.val() || {};
//     return Object.keys(data);
//   }
// );

// // Fetch orders
// export const fetchOrders = createAsyncThunk(
//   "consumer/fetchOrders",
//   async (uid) => {
//     const snap = await get(ref(database, "orders/"));
//     const allOrders = snap.val() || {};
//     return Object.entries(allOrders)
//       .filter(([, val]) => val.consumerId === uid)
//       .map(([id, val]) => ({ id, ...val }));
//   }
// );

// // Place order
// export const placeOrder = createAsyncThunk(
//   "consumer/placeOrder",
//   async ({ consumerId, farmerId, items }) => {
//     const orderRef = push(ref(database, "orders"));
//     await set(orderRef, {
//       consumerId,
//       farmerId,
//       items,
//       timestamp: Date.now(),
//     });

//     const notifRef = push(ref(database, `notifications/${farmerId}`));
//     await set(notifRef, {
//       message: `You received a new order from user ${consumerId}`,
//       timestamp: Date.now(),
//     });

//     return { id: orderRef.key, consumerId, farmerId, items };
//   }
// );

// const consumerSlice = createSlice({
//   name: "consumer",
//   initialState: {
//     orders: [],
//     wishlist: [],
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchWishlist.fulfilled, (state, action) => {
//         state.wishlist = action.payload;
//       })
//       .addCase(fetchOrders.fulfilled, (state, action) => {
//         state.orders = action.payload;
//       })
//       .addCase(placeOrder.fulfilled, (state, action) => {
//         state.orders.push(action.payload);
//       });
//   },
// });

// export default consumerSlice.reducer;
