// To render the all components, pages (main project -3 Weather App)

import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Loader from "./components/Loader";
import ErrorBoundary from "./components/ErrorBoundary";


const Home = lazy(() => import("./pages/Home"));
const WeatherDetails = lazy(() => import("./pages/WeatherDetails"));


function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/weather/:city" element={<WeatherDetails />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}


export default App;