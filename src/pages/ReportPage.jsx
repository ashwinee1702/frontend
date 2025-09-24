import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import io from "socket.io-client";
import "./ReportPage.css";

const socket = io("http://localhost:5000");

function ReportPage() {
  const [text, setText] = useState("");
  const [location, setLocation] = useState(null);
  const navigate = useNavigate();

  function handleVoiceInput() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.start();
    recognition.onresult = (event) => setText(event.results[0][0].transcript);
  }

  async function handleSend(e) {
    e.preventDefault();

    if (!text.trim()) {
      alert("Please enter or say something!");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords = { lat: position.coords.latitude, lng: position.coords.longitude };
        setLocation(coords);

        try {
          const response = await axios.post("http://localhost:5000/api/report", {
            text,
            location: coords,
            type: "Pending",
          });

          const reportData = {
            text,
            location: coords,
            caseId: response.data.caseId || "CASE123",
          };

          socket.emit("newReport", reportData);

          navigate("/confirmation", { state: { report: reportData } });
        } catch (err) {
          console.error(err);
          alert("Failed to send report!");
        }
      },
      () => alert("Could not get location.")
    );
  }

  return (
    <div className="report-container">
      <h2>🚨 Report Emergency</h2>
      <form onSubmit={handleSend} className="report-form">
        <textarea
          rows={4}
          placeholder="Describe your emergency..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="custom-textarea"
        />
        <div className="button-group">
          <button type="button" className="custom-btn voice-btn" onClick={handleVoiceInput}>
            🎙 Voice Input
          </button>
          <button type="submit" className="custom-btn send-btn">
            📤 Send
          </button>
        </div>
      </form>
      {location && (
        <p className="location-text">
          📍 Location: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
        </p>
      )}
    </div>
  );
}

export default ReportPage;
