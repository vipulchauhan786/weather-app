import { useState } from "react";
import React from "react";

function App() {
  const [cityInput, setCityInput] = useState("");
  const [city, setCity] = useState("New York");
  const [temp, setTemp] = useState("22°C");
  const [humidity, setHumidity] = useState("50%");
  const [wind, setWind] = useState("15 km/h");
  const [weatherIcon, setWeatherIcon] = useState("/weather-icon.png");

  const apiKey = "28ab8c1c4958cde62fcd023b9f41f08e";

  async function checkWeather() {
    if (cityInput.trim() === "") {
      alert("Please enter a city name");
      return;
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${cityInput}&appid=${apiKey}`;

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();
      console.log(data)

      if (data.cod !== 200) {
        alert("City not found");
        return;
      }

      setCity(data.name);
      setTemp(Math.round(data.main.temp) + "°C");
      setHumidity(data.main.humidity + "%");
      setWind(data.wind.speed + " km/h");

      const condition = data.weather[0].main;

      if (condition === "Clouds") {
        setWeatherIcon("/images/clouds.png");
      } else if (condition === "Clear") {
        setWeatherIcon("/images/sun.png");
      } else if (condition === "Rain") {
        setWeatherIcon("/images/Rain.png");
      } else if (condition === "Drizzle") {
        setWeatherIcon("/images/drizzle.png");
      } else if (condition === "Mist") {
        setWeatherIcon("/images/mist.png");
      } else {
        setWeatherIcon("/images/weather.png");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="card">
      <div className="search">
        <input
          type="text"
          placeholder="Enter city name"
          spellCheck="false"
          value={cityInput}
          onChange={(event) => setCityInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              checkWeather();
            }
          }}
        />
        <button onClick={checkWeather}>
          <img src="/search.png" alt="Search" />
        </button>
      </div>

      <div className="weather">
        <img className="weather-icon" src={weatherIcon} alt="Weather Icon" />
        <h1 className="temp">{temp}</h1>
        <h2 className="city">{city}</h2>

        <div className="details">
          <div className="col">
            <img src="/humidity.png" alt="Humidity" />
            <div>
              <p className="humidity">{humidity}</p>
              <p>Humidity</p>
            </div>
          </div>

          <div className="col">
            <img src="/wind.png" alt="Wind" />
            <div>
              <p className="wind">{wind}</p>
              <p>Wind Speed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
