import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchWeatherAlerts } from "../services/weatherApi";

export const getWeather = createAsyncThunk(
  "weather/get",
  async ({ lat, lon }) => {
    const res = await fetchWeatherAlerts(lat, lon);
    return res;
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: { data: null, status: "idle" },
  extraReducers: (builder) => {
    builder
      .addCase(getWeather.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getWeather.fulfilled, (state, action) => {
        state.data = action.payload;
        state.status = "succeeded";
      });
  },
});

export default weatherSlice.reducer;
