import { getDistance } from "geolib";

// consumer location
const consumerCoords = { latitude: 28.6, longitude: 77.2 };

// For each product/farm
const isNearby = (farmCoords) => {
  const distanceInMeters = getDistance(consumerCoords, {
    latitude: farmCoords.lat,
    longitude: farmCoords.lng,
  });
  return distanceInMeters <= 50000; // 50 km
};

// Usage
const nearbyFarms = allFarms.filter((farm) =>
  isNearby({ lat: farm.lat, lng: farm.lng })
);
