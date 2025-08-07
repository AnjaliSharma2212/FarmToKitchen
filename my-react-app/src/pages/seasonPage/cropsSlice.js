import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { database } from "../../services/firebase";
import { ref, push, set, update, remove, onValue } from "firebase/database";

// 🔁 Fetch all seasonal crops
export const fetchSeasonalCrops = createAsyncThunk("seasonal/fetch", () => {
  return new Promise((resolve) => {
    const dbRef = ref(database, "seasonalCrops/");
    onValue(dbRef, (snapshot) => {
      const data = snapshot.val() || {};
      const cropArray = Object.keys(data).map((id) => ({ id, ...data[id] }));
      resolve(cropArray);
    });
  });
});

// ➕ Add a new seasonal crop
export const addSeasonalCrop = createAsyncThunk(
  "seasonal/add",
  async (cropData) => {
    const cropRef = push(ref(database, "seasonalCrops/"));
    await set(cropRef, cropData);
    return { id: cropRef.key, ...cropData };
  }
);

// 🗑️ Delete seasonal crop
export const deleteSeasonalCrop = createAsyncThunk(
  "seasonal/delete",
  async (id) => {
    await remove(ref(database, `seasonalCrops/${id}`));
    return id;
  }
);

// ✏️ Update seasonal crop
export const updateSeasonalCrop = createAsyncThunk(
  "seasonal/update",
  async ({ id, updatedData }) => {
    await update(ref(database, `seasonalCrops/${id}`), updatedData);
    return { id, updatedData };
  }
);

// 🧠 Slice
const seasonalCropSlice = createSlice({
  name: "seasonalCrops",
  initialState: {
    crops: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSeasonalCrops.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSeasonalCrops.fulfilled, (state, action) => {
        state.loading = false;
        state.crops = action.payload;
      })
      .addCase(fetchSeasonalCrops.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(addSeasonalCrop.fulfilled, (state, action) => {
        state.crops.push(action.payload);
      })

      .addCase(deleteSeasonalCrop.fulfilled, (state, action) => {
        state.crops = state.crops.filter((crop) => crop.id !== action.payload);
      })

      .addCase(updateSeasonalCrop.fulfilled, (state, action) => {
        const index = state.crops.findIndex(
          (crop) => crop.id === action.payload.id
        );
        if (index !== -1) {
          state.crops[index] = {
            ...state.crops[index],
            ...action.payload.updatedData,
          };
        }
      });
  },
});

export default seasonalCropSlice.reducer;
