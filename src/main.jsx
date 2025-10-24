import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MyNavbar from "./components/MyNavbar";
import Home from "./pages/Home";
import TP2 from "./pages/TP2";
import TP3 from "./pages/TP3";
import "bootstrap/dist/css/bootstrap.min.css";
import Servicios from "./pages/Servicios";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import CurrencyConverter from './pages/CurrencyConverter';

function MainApp() {
  return (
    <Router>
      <div className="min-vh-100 bg-light">
        <MyNavbar />
        <div className="container mt-3">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tp2" element={<TP2 />} />
            <Route path="/tp3" element={<TP3 />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/convertidor" element={<CurrencyConverter />} /> {/* Nueva ruta */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MainApp />
  </React.StrictMode>
);
