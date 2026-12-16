// Asli API: Open-Meteo (free, non-commercial use ke liye key nahi chahiye)
// Docs: https://open-meteo.com/en/docs
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// Har destination ki jagah: [latitude, longitude]
const places = {
  Amritsar: [31.634, 74.872],
  Manali: [32.243, 77.189],
  Shimla: [31.105, 77.173],
  Goa: [15.491, 73.828],
  Jaipur: [26.912, 75.787],
  Kashmir: [34.084, 74.797], // Srinagar
  Delhi: [28.614, 77.209],
  Dubai: [25.205, 55.271],
};

// Open-Meteo mausam ko number (WMO code) me bhejta hai
function describe(code) {
  if (code === 0) return "☀️ Clear";
  if (code <= 3) return "⛅ Cloudy";
  if (code <= 48) return "🌫️ Fog";
  if (code <= 67) return "🌧️ Rain";
  if (code <= 77) return "❄️ Snow";
  if (code <= 82) return "🌦️ Showers";
  if (code <= 86) return "❄️ Snow showers";
  return "⛈️ Thunderstorm";
}

// Ek hi request me saari jagahon ka abhi ka mausam
export async function getWeather() {
  const names = Object.keys(places);
  const params = new URLSearchParams({
    latitude: names.map((n) => places[n][0]).join(","),
    longitude: names.map((n) => places[n][1]).join(","),
    current: "temperature_2m,weather_code",
  });

  const response = await fetch(`${WEATHER_URL}?${params}`, {
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Weather is not available right now.");

  // Jawab ek list hai, usi order me jisme jagahein bheji thi
  const list = await response.json();

  const weather = {};
  names.forEach((name, i) => {
    const { temperature_2m, weather_code } = list[i].current;
    weather[name] = `${describe(weather_code)}, ${Math.round(temperature_2m)}°C`;
  });
  return weather;
}
