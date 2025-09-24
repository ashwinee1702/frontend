import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import "./Dashboard.css";

const socket = io("http://localhost:5000");

function Dashboard() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    socket.on("newReport", (report) => {
      setReports((prev) => [report, ...prev]);
    });

    return () => socket.off("newReport");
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
              <p><strong>Case ID:</strong> {r.caseId}</p>
              <p><strong>Description:</strong> {r.text}</p>
              <p><strong>Location:</strong> {r.location.lat.toFixed(4)}, {r.location.lng.toFixed(4)}</p>
              <p><strong>Status:</strong> {r.type}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
