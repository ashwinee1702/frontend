// =============================
// src/pages/Dashboard.jsx
// =============================
import React, { useEffect, useState } from "react";
import { socket } from "../lib/socket";  // shared instance 
import MapMini from "../components/MapMini.jsx";

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const [traces, setTraces] = useState({}); // { caseId: [steps...] }

  useEffect(() => {
    const onIncident = (report) => {
      setReports((prev) => {
        const exists = prev.find((r) => r.caseId === report.caseId);
        if (exists) return prev.map((r) => (r.caseId === report.caseId ? report : r));
        return [report, ...prev];
      });
    };

    const onTrace = (data) => {
      setTraces((prev) => {
        const list = prev[data.incidentId] || [];
        return { ...prev, [data.incidentId]: [...list, data] };
      });
    };

    socket.on("incident-updated", onIncident);
    socket.on("trace-step", onTrace);

    return () => {
      socket.off("incident-updated", onIncident);
      socket.off("trace-step", onTrace);
    };
  }, []);

  return (
    <div className="dashboard-container">
      <h2>📋 Responder Dashboard</h2>

      {reports.length === 0 ? (
        <p>No reports yet.</p>
      ) : (
        <ul className="report-list">
          {reports.map((r) => (
            <li key={r.caseId} className="report-item">
              <div className="report-top">
                <div className="report-meta">
                  <p><strong>Case ID:</strong> {r.caseId}</p>
                  <p><strong>Type:</strong> {r.type || r.selectedType || "GENERAL"}</p>
                  <p><strong>Status:</strong> {r.status || "unknown"}</p>
                  {typeof r.confidence === "number" && (
                    <p><strong>Classifier confidence:</strong> {(r.confidence * 100).toFixed(0)}%</p>
                  )}
                </div>

                <div className="report-map">
                  <MapMini
                    lat={r.location?.lat}
                    lng={r.location?.lng}
                    size={{ w: 250, h: 160 }}
                  />
                </div>
              </div>

              <p className="desc">
                <strong>Description:</strong>{" "}
                {r.original ?? r.translated ?? "(no description)"}
              </p>

              {/* Trace timeline */}
              <div className="trace-box">
                <p><strong>Processing Timeline:</strong></p>
                <ul>
                  {(traces[r.caseId] || []).map((t, idx) => (
                    <li key={idx}>
                      [{new Date(t.ts || Date.now()).toLocaleTimeString()}] {t.step}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}