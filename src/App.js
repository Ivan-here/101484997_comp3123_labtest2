import React, { useState, useEffect } from "react";
import "./App.css";
import Search from "./components/Search";
import Weather from "./components/Weather";

const API_KEY = '26fe682713990e0fe7c179ba5a86ccbc';

function App() {

    const[city, setCity] = React.useState('Toronto');
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(false);
    const [weather, setWeather] = React.useState(null);

    const fetchWeather = async (city) => {
        if (!city) return;
        setLoading(true); //initially make it load
        setError(false); //initially clear errors
        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`
            );
        if (!response.ok) {
            if (response.status === 404) {
                throw Error('City Not Found');
            }
            throw Error("Failed to fetch weather");
        }
        const data = await response.json();
        setWeather(data);
    }
    catch(err)
        {
            setError(err.message);
            setWeather(null);
        }
        finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeather(city);
    }, []);

    const handleSearch = (newCity) => {
        setCity(newCity);
        fetchWeather(newCity);
    };

    return (
        <div className="app-root">
            <div className="weather-app-container">
                <h1 className="title">Weather App</h1>

                <Search onSearch={handleSearch} initialCity={city} />

                {loading && <div className="loading-message">Loading...</div>}
                {!loading && error && (
                    <div className="error-message">{error}</div>
                )}
                {!loading && !error && weather && (
                    <Weather weather={weather} />
                )}
            </div>
        </div>
    );
}

export default App;
