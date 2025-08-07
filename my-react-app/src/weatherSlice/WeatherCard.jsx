// src/components/WeatherCard.jsx
import React from "react";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const condition = weather?.weather?.[0]?.main;
  const description = weather?.weather?.[0]?.description;
  const temperature = weather?.main?.temp;
  const location = weather?.name;
  const icon = weather?.weather?.[0]?.icon;
  console.log("WeatherCard props:", weather);

  return (
    <div className="bg-blue-100 text-gray-800 rounded-xl shadow-md p-4 max-w-sm">
      <div className="flex items-center gap-4">
        {icon && (
          <img
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt={condition}
            className="w-16 h-16"
          />
        )}
        <div>
          <h3 className="text-xl font-semibold">{location}</h3>
          <p className="capitalize text-gray-600">{description}</p>
          <p className="text-2xl font-bold">{temperature}°C</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
