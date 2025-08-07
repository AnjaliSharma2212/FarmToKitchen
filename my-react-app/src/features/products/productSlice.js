import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { database } from "../../services/firebase";
import {
  ref,
  set,
  push,
  remove,
  update,
  onValue,
  child,
  get,
} from "firebase/database";
import { toast } from "react-toastify";
import { updateDoc } from "firebase/firestore";

// 🔁 Fetch only logged-in farmer's products
export const fetchProducts = createAsyncThunk(
  "product/fetch",
  async (_, { getState }) => {
    const { auth } = getState();
    const uid = auth.uid;
    const role = auth.role;

    return new Promise((resolve) => {
      const dbRef = ref(database, "products/");
      onValue(dbRef, (snapshot) => {
        const data = snapshot.val() || {};
        const productArray = Object.keys(data).map((id) => ({
          id,
          ...data[id],
        }));

        // ✅ If role is farmer, return only own products
        if (role === "farmer") {
          resolve(productArray.filter((product) => product.farmerUid === uid));
        } else {
          // ✅ For consumers, return all
          resolve(productArray);
        }
      });
    });
  }
);

export const updateOrder = createAsyncThunk(
  "orders/updateOrder",
  async ({ id, updatedData }) => {
    const orderRef = doc(database, `orders/${id}`);
    await updateDoc(orderRef, updatedData);
    return { id, updatedData };
  }
);

// ➕ Add product with farmer UID
export const addProduct = createAsyncThunk(
  "product/add",
  async (product, { getState }) => {
    const state = getState();
    const farmerUid = state.auth.uid;

    const productRef = push(ref(database, "products/"));
    const dataToSave = {
      ...product,
      farmerId: farmerUid, // ✅ Save it clearly
      farmerUid: farmerUid,

      createdAt: Date.now(), //
    };

    await set(productRef, dataToSave);
    return { id: productRef.key, ...dataToSave };
  }
);

// 🗑️ Delete product
export const deleteProduct = createAsyncThunk("product/delete", async (id) => {
  await remove(ref(database, `products/${id}`));
  return id;
});

// ✏️ Update product
export const updateProduct = createAsyncThunk(
  "product/update",
  async ({ id, updatedData }) => {
    await update(ref(database, `products/${id}`), updatedData);
    return { id, updatedData };
  }
);

// 📦 Place order (consumer to farmer)
export const placeOrder = createAsyncThunk(
  "orders/place",
  async (
    { productId, consumerId, quantity = 1, address, paymentMethod = "cod" },
    { getState }
  ) => {
    const productSnap = await get(
      child(ref(database), `products/${productId}`)
    );
    if (!productSnap.exists()) {
      throw new Error("Product not found");
    }

    const product = productSnap.val();
    // const farmerId = product.farmerId || product.farmerUid;
    const total = Number(product.price) * Number(quantity);
    const orderRef = push(ref(database, "orders/"));
    const orderData = {
      consumerId,
      farmerUid,
      status: "Pending",
      address,
      createdAt: new Date().toISOString(),
      isPaid: false,
      total,
      items: [
        {
          productId,
          name: product.name,
          price: product.price,
          quantity,
          image: product.image,
          farmerUid,
        },
      ],
    };

    await set(orderRef, orderData);
    return { id: orderRef.key, ...orderData };
  }
);

// 🔍 Optional: Fetch orders specific to logged-in consumer
export const fetchOrders = createAsyncThunk(
  "orders/fetch",
  async (_, { getState }) => {
    const uid = getState().auth.uid;

    return new Promise((resolve) => {
      const ordersRef = ref(database, "orders/");
      onValue(ordersRef, (snapshot) => {
        const data = snapshot.val() || {};
        const orderArray = Object.keys(data)
          .map((id) => ({ id, ...data[id] }))
          .filter((order) => order.consumerId === uid); // ✅ Own orders only
        resolve(orderArray);
      });
    });
  }
);
export const fetchFarmerOrders = createAsyncThunk(
  "orders/farmerFetch",
  async (_, { getState }) => {
    const uid = getState().auth.uid;

    return new Promise((resolve) => {
      const ordersRef = ref(database, "orders/");
      onValue(ordersRef, (snapshot) => {
        const data = snapshot.val() || {};
        const orderArray = Object.keys(data)
          .map((id) => ({ id, ...data[id] }))
          .filter((order) =>
            order.items?.some((item) => item.farmerUid === uid)
          );

        resolve(orderArray);
      });
    });
  }
);
// 🗑️ DELETE ORDER
export const deleteOrder = createAsyncThunk(
  "orders/delete",
  async (orderId) => {
    await remove(ref(database, `orders/${orderId}`));
    return orderId;
  }
);
// 🔄 UPDATE ORDER STATUS
export const updateOrderStatus = createAsyncThunk(
  "orders/updateStatus",
  async ({ orderId, newStatus }) => {
    const orderRef = ref(database, `orders/${orderId}`);
    await update(orderRef, { status: newStatus });
    return { orderId, newStatus };
  }
);

const productSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    loading: false,
    error: null,
    orders: [],
    notifications: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 🛒 FETCH PRODUCTS
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // ➕ ADD PRODUCT
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
        toast.success("Product added!");
      })

      // 🗑️ DELETE PRODUCT
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p.id !== action.payload);
        toast.success("Product deleted.");
      })

      // ✏️ UPDATE PRODUCT
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.products.findIndex(
          (p) => p.id === action.payload.id
        );
        if (index !== -1) {
          state.products[index] = {
            ...state.products[index],
            ...action.payload.updatedData,
          };
        }
        toast.success("Product updated.");
      })

      // 📦 PLACE ORDER
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.orders.push(action.payload);
        toast.success("Order placed successfully!");
      })

      // 📥 FETCH ORDERS
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
      })
      // 🗑️ DELETE ORDER
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter(
          (order) => order.id !== action.payload
        );
        toast.success("Order Cancel successfully!");
      })
      .addCase(fetchFarmerOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFarmerOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;

        // Optional: notifications
        const newNotifs = action.payload.filter(
          (order) =>
            !state.notifications.some((n) => n.id === order.id) &&
            order.status === "Pending"
        );
        if (newNotifs.length) {
          state.notifications.push(...newNotifs);
        }
      })
      .addCase(fetchFarmerOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const { orderId, newStatus } = action.payload;
        const index = state.orders.findIndex((order) => order.id === orderId);
        if (index !== -1) {
          state.orders[index].status = newStatus;
          toast.success(`Order marked as ${newStatus}`);
        }
      })
      .addCase(updateOrder.fulfilled, (state, action) => {
        const { orderId, newStatus } = action.payload;
        const orderIndex = state.orders.findIndex((o) => o.id === orderId);
        if (orderIndex !== -1) {
          state.orders[orderIndex].status = newStatus;
        }
      });
  },
});

export default productSlice.reducer;
