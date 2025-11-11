import React, { useState } from "react";
import axios from "axios";
 

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "63130c8c787b4c563af38207b900e4cd";

  const getWeather = async () => {
    const query = city.trim();
    if (!query) return;
    try {
      setError("");
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`
      );
      setWeather(res.data);
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Network error. Try again.");
      }
      setWeather(null);
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    getWeather();
  };

  return (
    <div className="weather-app">
      <h2>Check Weather </h2>
      <form className="search-box" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Get Weather</button>
      </form>

      {error && <div className="error">{error}</div>}

      {weather && (
        <div className="weather-info">
          <h3>
            {weather.name}, {weather.sys.country}
          </h3>
          <p>🌡 {Math.round(weather.main.temp)}°C</p>
          <p>☁ {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

