const WEATHER_API_KEY = "447410ca2089bb9de095fb1bfe63f672";

export const fetchWeatherAlerts = async (lat, lon) => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}`
  );
  const data = await res.json();
  return data;
};
