// src/components/WeatherSection.jsx
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import { toast } from "react-toastify";
import { getWeather } from "./weatherSlice";
import WeatherCard from "./WeatherCard";

const WeatherSection = ({ location }) => {
  const dispatch = useDispatch();
  const { data, status } = useSelector((state) => state.weather);
  const alertShown = useRef(false);

  useEffect(() => {
    if (location?.lat && location?.lon) {
      dispatch(getWeather({ lat: location.lat, lon: location.lon }));
    }
  }, [dispatch, location]);

  useEffect(() => {
    if (!data || alertShown.current) return;

    const condition = data.weather?.[0]?.main?.toLowerCase();
    const alertTypes = ["storm", "rain", "extreme", "snow", "thunderstorm"];

    if (condition && alertTypes.includes(condition)) {
      toast.error(`⚠️ Weather Alert: ${data.weather[0].description}`);
      alertShown.current = true;
    }
  }, [data]);

  return (
    <div className="my-6">
      <WeatherCard weather={data} />
    </div>
  );
};

export default WeatherSection;
