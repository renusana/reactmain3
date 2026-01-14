// Weather details using useparams

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";


const WeatherDetails = () => {
    const { city } = useParams();
    const [details, setDetails] = useState(null);


    useEffect(() => {
        axios
            .get(`/weather?q=${city}&units=metric&appid=YOUR_API_KEY`)
            .then(res => setDetails(res.data));
    }, [city]);


    if (!details) return <p>Loading...</p>;


    return (
        <div>
            <h2>{details.name}</h2>
            <p>Humidity: {details.main.humidity}%</p>
            <p>Wind Speed: {details.wind.speed} m/s</p>
        </div>
    );
};


export default WeatherDetails;