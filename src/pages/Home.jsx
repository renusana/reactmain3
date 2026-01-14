// search bar and conditional rendering

import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";


const Home = () => {
    const [city, setCity] = useState("");


    return (
        <div>
            <h1 style={{ color: "orange" }}>Weather Forecast App</h1>
            <SearchBar onSearch={setCity} />
            {city && <WeatherCard city={city} />}
        </div>
    );
};


export default Home;