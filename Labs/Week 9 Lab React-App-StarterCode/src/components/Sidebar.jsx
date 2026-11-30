import { useState, useEffect } from "react";

// Open-Meteo: today's min and max temperature for London (free, no API key)
const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=51.5085&longitude=-0.1257" +
  "&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min" +
  "&timezone=Europe%2FLondon&forecast_days=1&models=ukmo_seamless";

export default function Sidebar() {
  // State: the weather data, and whether it failed to load
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(false);

  // useEffect with [] runs once, when the sidebar first appears
  useEffect(() => {
    fetch(WEATHER_URL)
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((data) => setWeather(data))   // save the data, which re-renders the sidebar
      .catch(() => setError(true));       // show a message if it fails
  }, []);

  return (
    <aside className="sidebar">
      <input type="text" className="search" id="search" name="search" placeholder="Search"></input>

      <section className="weather" aria-live="polite">
        <h3>London weather today</h3>
        {error && <p>Sorry, the forecast could not be loaded.</p>}
        {!error && !weather && <p>Loading forecast…</p>}
        {weather && (
          <ul>
            <li>Now: {weather.current.temperature_2m} °C</li>
            <li>Max: {weather.daily.temperature_2m_max[0]} °C</li>
            <li>Min: {weather.daily.temperature_2m_min[0]} °C</li>
          </ul>
        )}
      </section>
    </aside>
  );
}