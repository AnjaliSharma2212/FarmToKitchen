// src/features/category/categorySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../../services/firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

const initialState = {
  categories: [],
  loading: false,
  error: null,
};

// 🔄 Add Category
export const addCategory = createAsyncThunk(
  "category/addCategory",
  async ({ name, image }, thunkAPI) => {
    try {
      // Upload image to Cloudinary
      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", "x3nycw8l"); // set this in your Cloudinary account

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/de6xc8ig8/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      const imageUrl = data.secure_url;

      // Save to Firestore
      const docRef = await addDoc(collection(db, "categories"), {
        name,
        imageUrl,
        createdAt: Timestamp.now(),
      });

      return { id: docRef.id, name, imageUrl };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

// 📄 Fetch All Categories
export const fetchCategories = createAsyncThunk(
  "category/fetchCategories",
  async (_, thunkAPI) => {
    try {
      const querySnapshot = await getDocs(collection(db, "categories"));
      const categories = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      return categories;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

// ❌ Delete Category
export const deleteCategory = createAsyncThunk(
  "category/deleteCategory",
  async (id, thunkAPI) => {
    try {
      const categoryDoc = doc(db, "categories", id);
      await deleteDoc(categoryDoc);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);
// 🔄 Update Category
export const updateCategory = createAsyncThunk(
  "category/updateCategory",
  async ({ id, name, image }, thunkAPI) => {
    try {
      let imageUrl = null;

      if (image) {
        const formData = new FormData();
        formData.append("file", image);
        formData.append("upload_preset", "x3nycw8l");

        const res = await fetch(
          "https://api.cloudinary.com/v1_1/de6xc8ig8/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await res.json();
        imageUrl = data.secure_url;
      }

      const updatePayload = { name };
      if (imageUrl) updatePayload.imageUrl = imageUrl;

      await updateDoc(doc(db, "categories", id), updatePayload);
      return { id, ...updatePayload };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Add Category
      .addCase(addCategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories.push(action.payload);
      })
      .addCase(addCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Categories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Category
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter(
          (cat) => cat.id !== action.payload
        );
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.categories = state.categories.map((cat) =>
          cat.id === action.payload.id ? { ...cat, ...action.payload } : cat
        );
      });
  },
});

export default categorySlice.reducer;
