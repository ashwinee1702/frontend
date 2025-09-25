// src/components/ReportPanel.jsx
import React from "react";
import MapMini from "../components/MapMini.jsx";

/**
 * Props:
 * - lowBandwidth, setLowBandwidth
 * - text, setText
 * - recording, startRecording, stopRecording
 * - handleBrowserSTT
 * - sendTextReport, sendVoiceReport
 * - audioBlob
 * - uiHint
 * - isOffline
 * - coords: { lat: number, lng: number } | null
 */
export default function ReportPanel(props) {
  const {
    lowBandwidth, setLowBandwidth,
    text, setText,
    recording, startRecording, stopRecording,
    handleBrowserSTT,
    sendTextReport, sendVoiceReport,
    audioBlob,
    uiHint,
    isOffline,
    coords
  } = props;

  return (
    <div className="report-panel">
      {/* Toggle */}
      <label className="lbw-toggle">
        <input
          type="checkbox"
          checked={lowBandwidth}
          onChange={(e) => setLowBandwidth(e.target.checked)}
        />
        <span>Low-bandwidth mode</span>
      </label>

      {/* Map + Message */}
      <div className="map-and-message">
        {/* Message + controls */}
        <div className="message-side">
          <textarea
            rows={4}
            placeholder="Describe your emergency in your language…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="custom-textarea"
          />

          <div className="button-group">
            <button
              type="button"
              className="custom-btn voice-btn"
              onClick={handleBrowserSTT}
            >
              🎙 Speak (Browser STT)
            </button>

            {recording ? (
              <button
                type="button"
                className="custom-btn stop-btn"
                onClick={stopRecording}
              >
                ⏹ Stop Recording
              </button>
            ) : (
              <button
                type="button"
                className="custom-btn record-btn"
                onClick={startRecording}
              >
                ⏺ Record Voice
              </button>
            )}

            <button
              type="button"
              className="custom-btn send-btn"
              onClick={sendTextReport}
              disabled={!text?.trim()}
            >
              📤 Send Text
            </button>

            <button
              type="button"
              className="custom-btn send-btn"
              onClick={sendVoiceReport}
              disabled={!audioBlob}
            >
              📤 Send Voice
            </button>
          </div>

          {uiHint && <p className="hint">{uiHint}</p>}
          {isOffline && (
            <p className="offline-banner">
              📴 Offline: reports will auto-send when online.
            </p>
          )}
        </div>

        {/* Mini Map */}
        <div className="mini-map-panel">
          <p><strong>📍 Location</strong></p>
          <MapMini lat={coords?.lat} lng={coords?.lng} />
          {coords && (
            <p className="location-text">
              {coords.lat?.toFixed(4)}, {coords.lng?.toFixed(4)}
            </p>
          )}
        </div>
      </div>

      {/* Demo note */}
      <div className="demo-note">
        <details>
          <summary>🎭 Demo options (for judges)</summary>
          <ul>
            <li>Simulate WhatsApp/SMS intake from backend → should appear in Dashboard flow.</li>
            <li>Toggle Low-bandwidth and go offline (DevTools) to show offline queue + later flush.</li>
          </ul>
        </details>
      </div>
    </div>
  );
}