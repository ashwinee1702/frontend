// =============================
// src/pages/ConfirmationPage.jsx
// =============================
import React from "react";
import MapMini from "../components/MapMini.jsx";
import { useLocation } from "react-router-dom";
import { useSocketOrPoll } from "../hooks/useSocketOrPoll.js";

export default function ConfirmationPage() {
  const locationHook = useLocation();
  const { report } = locationHook.state || {};
  const caseId = report?.caseId;
  const result = useSocketOrPoll(caseId) || {};
  if (!report) return <p>No report data found!</p>;

  const mode = result.mode || "socket";
  const status = result.status || report?.status || "Pending";
  const traces = Array.isArray(result.traces) ? result.traces : [];

  const latText = typeof report.location?.lat === "number" ? report.location.lat.toFixed(4) : "—";
  const lngText = typeof report.location?.lng === "number" ? report.location.lng.toFixed(4) : "—";

  return (
    <div className="confirmation-container">
      <h2>✅ Report Sent</h2>
      <p><strong>Dispatch ID:</strong> {caseId}</p>
      <p><strong>Description:</strong> {report.original ?? report.translated ?? "(no description)"}</p>
      <p><strong>Location:</strong> {latText}, {lngText}</p>
      <p><strong>Type:</strong> {report.type || report.selectedType || "Auto"}</p>
      <p><strong>Status:</strong> {status} <em className="mode-chip">({mode})</em></p>

      <div className="map-wrap">
        <MapMini lat={report.location?.lat} lng={report.location?.lng} />
      </div>

      {/* Trace timeline */}
      <div className="trace-box">
        <p><strong>Processing Timeline:</strong></p>
        <ul>
          {traces.map((t, idx) => (
            <li key={idx}>[{new Date(t.ts || Date.now()).toLocaleTimeString()}] {t.step}</li>
          ))}
        </ul>
      </div>

      <p className="privacy-foot">🔒 We store minimal PII and only for dispatch.</p>
    </div>
  );
}