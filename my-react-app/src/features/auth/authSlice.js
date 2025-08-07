import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  uid: null,
  user: null,
  name: null,
  role: null,
  bio: "",
  photoURL: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { uid, user, role, name, bio, photoURL } = action.payload;
      state.uid = uid;
      state.user = { uid, name, bio, role, photoURL };
      state.role = role;
      state.bio = bio || "";
      state.photoURL = photoURL || "";
    },
    logout: (state) => {
      state.uid = null;
      state.user = null;
      state.role = null;
      state.name = null;
      state.bio = "";
      state.photoURL = null;
    },
    updateProfileData: (state, action) => {
      const { name, photoURL } = action.payload;
      if (name) state.name = name;
      if (photoURL) state.photoURL = photoURL;
    },
    // updateAuth: (state, action) => {
    //   const { name, bio, photoURL } = action.payload;
    //   if (name !== undefined) state.name = name;
    //   if (bio !== undefined) state.bio = bio;
    //   if (photoURL !== undefined) state.photoURL = photoURL;
    // },
    updateAuth: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { login, logout, updateAuth, updateProfileData } =
  authSlice.actions;
export default authSlice.reducer;
