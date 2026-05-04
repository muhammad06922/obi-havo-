import React from "react";
import "./curunt.css";

const CurrentWeather = ({ data }) => {
  return (
    <div className="weather">
      <div className="top">
        <div>
          <p className="city">{data.citiy}</p>
          <p className="weather-description">{data.current.condition.text}</p>
        </div>
        <img
          alt="weather"
          className="weather-icon"
          src={`https:${data.current.condition.icon}`}
        />
      </div>
      <div className="bottom">
        <p className="temperature">{Math.round(data.current.temp_c)}°C</p>
        <div className="details">
          <div className="parameter-row">
            <span className="parameter-label">Details  </span>
          </div>
          <div className="parameter-row">
            <span className="parameter-label">Feels like</span>
            <span className="parameter-value">
              {Math.round(data.current.feelslike_c)}°C
            </span>
          </div>
          <div className="parameter-row">
            <span className="parameter-label">Wind</span>
            <span className="parameter-value">{Math.round(data.current.wind_kph)} m/s</span>
          </div>
          <div className="parameter-row">
            <span className="parameter-label">Humidity</span>
            <span className="parameter-value">{data.current.humidity}%</span>
          </div>
          <div className="parameter-row">
            <span className="parameter-label">Pressure</span>
            <span className="parameter-value">{Math.round(data.current.pressure_in)} hPa</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;