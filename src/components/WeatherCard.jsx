// Weather card using useMemo, axios, useEffect:

import React, { useEffect, useState, useMemo } from "react";
import axios from "../api/axios";
import { Link } from "react-router-dom";


const WeatherCard = React.memo(({ city }) => {
    const [weather, setWeather] = useState(null);


    useEffect(() => {
        axios
            .get(`/weather?q=${city}&units=metric&appid=YOUR_API_KEY`)
            .then(res => setWeather(res.data));
    }, [city]);


    const temperature = useMemo(() => {
        return weather ? Math.round(weather.main.temp) : null;
    }, [weather]);


    if (!weather) return <p>Loading...</p>;


    return (
        <div>
            <h2>{weather.name}</h2>
            <p>{temperature}°C</p>
            <Link to={`/weather/${city}`}>View Details</Link>
        </div>
    );
});


export default WeatherCard;