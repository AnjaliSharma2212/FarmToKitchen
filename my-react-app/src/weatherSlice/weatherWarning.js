export const getWeatherWarning = async (lat, lon) => {
  if (!lat || !lon || isNaN(lat) || isNaN(lon)) {
    console.log("Invalid coordinates for weather API:", { lat, lon });
    return null;
  }

  const API_KEY = "447410ca2089bb9de095fb1bfe63f672";
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      console.warn("Weather API error:", data);
      return null;
    }

    const condition = data?.weather?.[0]?.main || "";
    const windSpeed = data?.wind?.speed || 0;
    const temperature = data?.main?.temp;

    let warning = "";
    if (["Thunderstorm", "Rain", "Drizzle", "Snow"].includes(condition)) {
      warning = `⚠️ Weather Alert: ${condition} expected on your farm`;
    } else if (windSpeed > 12) {
      warning = "⚠️ High Winds";
    }

    return {
      temperature,
      warning,
    };
  } catch (error) {
    console.error("Failed to fetch weather:", error);
    return null;
  }
};
