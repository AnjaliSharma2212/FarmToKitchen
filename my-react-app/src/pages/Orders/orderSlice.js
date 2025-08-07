// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { db } from "../../services/firebase";
// import {
//   collection,
//   addDoc,
//   getDocs,
//   query,
//   where,
//   Timestamp,
// } from "firebase/firestore";

// // Place a new order
// export const placeOrder = createAsyncThunk(
//   "orders/placeOrder",
//   async (orderData) => {
//     const orderRef = await addDoc(collection(db, "orders"), {
//       ...orderData,
//       timestamp: Timestamp.now(),
//       status: "pending",
//     });
//     return { id: orderRef.id, ...orderData };
//   }
// );

// // Fetch orders for a specific consumer
// export const fetchOrders = createAsyncThunk(
//   "orders/fetchOrders",
//   async (consumerId) => {
//     const q = query(
//       collection(db, "orders"),
//       where("consumerId", "==", consumerId)
//     );
//     const snapshot = await getDocs(q);
//     return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//   }
// );

// const orderSlice = createSlice({
//   name: "orders",
//   initialState: {
//     orders: [],
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(placeOrder.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(placeOrder.fulfilled, (state, action) => {
//         state.loading = false;
//         state.orders.push(action.payload);
//       })
//       .addCase(fetchOrders.fulfilled, (state, action) => {
//         state.loading = false;
//         state.orders = action.payload;
//       })
//       .addCase(placeOrder.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.error.message;
//       });
//   },
// });

// export default orderSlice.reducer;
