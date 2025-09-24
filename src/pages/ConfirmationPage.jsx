import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import io from "socket.io-client";
import "./ConfirmationPage.css";

const socket = io("http://localhost:5000");

function ConfirmationPage() {
  const locationHook = useLocation();
  const { report } = locationHook.state || {};
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    if (!report) return;

    socket.on(`statusUpdate-${report.caseId}`, (newStatus) => {
      setStatus(newStatus);
    });

    return () => socket.off(`statusUpdate-${report.caseId}`);
  }, [report]);

  if (!report) return <p>No report data found!</p>;

  return (
    <div className="confirmation-container">
      <h2>Report Sent!! </h2>
      <p><strong>Case ID:</strong> {report.caseId}</p>
      <p><strong>Description:</strong> {report.text}</p>
      <p><strong>Location:</strong> {report.location.lat.toFixed(4)}, {report.location.lng.toFixed(4)}</p>
      <p><strong>Status:</strong> {status}</p>
    </div>
  );
}

export default ConfirmationPage;
