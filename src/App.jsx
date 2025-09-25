console.log("VITE_API_BASE_URL =", import.meta.env.VITE_API_BASE_URL);
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ReportPage from "./pages/ReportPage.jsx";
import ConfirmationPage from "./pages/ConfirmationPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ReportPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}