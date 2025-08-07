import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { getWeather } from "../weatherSlice/weatherSlice";
import { toast } from "react-toastify";

const WeatherAlerts = ({ location }) => {
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.weather);

  useEffect(() => {
    if (location) {
      dispatch(getWeather(location));
    }
  }, [location]);

  useEffect(() => {
    if (data?.weather?.[0]) {
      const condition = data.weather[0].main.toLowerCase();
      if (["storm", "rain", "extreme", "snow"].includes(condition)) {
        toast.error(`⚠️ Weather Alert: ${condition}`);
      }
    }
  }, [data]);

  return null; // purely notification-based
};

export default WeatherAlerts;
