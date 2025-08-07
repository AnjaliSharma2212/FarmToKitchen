import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
import { nanoid } from "@reduxjs/toolkit";
const toastSlice = createSlice({
  name: "toast",
  initialState: [],
  reducers: {
    showToast: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(message, type = "success") {
        return {
          payload: {
            id: nanoid(),
            message,
            type,
          },
        };
      },
    },
    removeToast(state, action) {
      return state.filter((toast) => toast.id !== action.payload);
    },
  },
});
export const { showToast, removeToast } = toastSlice.actions;
export default toastSlice.reducer;
