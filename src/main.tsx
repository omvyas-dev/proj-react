import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.tsx";
import { HotelDetails } from "./components/HotelDetails.tsx"; // ✅ import your details page
import "./index.css";
import { AIPlanner } from "./components/AIPlanner.tsx";
import "pannellum/build/pannellum.css";

import * as THREE from "three";
import { AllHotels } from "./components/AllHotels.jsx";
(window as any).THREE = THREE;

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      {/* Home Page */}
      <Route path="/" element={<App />} />
<Route path="/ai-planner" element={<AIPlanner />} />

      {/* Hotel Details Page */}
      <Route path="/hotel-details" element={<HotelDetails />} />
      <Route path="/all-hotels" element={<AllHotels />} />
    </Routes>
  </BrowserRouter>
);
