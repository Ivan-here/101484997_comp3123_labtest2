import React from "react";

function Weather({weather}) {

    if (!weather) {
        return <div>Loading...</div>
    }

    const {
        name,
        sys,
        main,
        weather: weatherArray,
        wind,
    } = weather;

    const condition = weatherArray[0];
    const iconUrl = `https://openweathermap.org/img/wn/${condition.icon}@2x.png`;

    const temp = Math.round(main.temp - 273.15);
    const feelsLike = Math.round(main.feels_like - 273.15); //Here converting from K to C

    return (
        <div className="weather_block">
            <h1>{name}, {sys.country}</h1>

            <img src ={iconUrl} />
            <h4>{temp}°C</h4>
            <p>{condition.description}</p>

            <div className="extra_details">
                <p>Humidity: {main.humidity}</p>
                <p>Wind speed: {wind.speed} m/s</p>
                <p>Feels: {feelsLike}°C</p>
            </div>
        </div>
    )
}
export default Weather;