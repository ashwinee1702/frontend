// frontend/src/lib/api.js
const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function req(path, { method = "GET", headers = {}, body } = {}) {
  const r = await fetch(`${BASE}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body,
  });
  if (!r.ok) {
    const t = await r.text().catch(() => "");
    throw new Error(`HTTP ${r.status} ${r.statusText} — ${t}`);
  }
  return r.json().catch(() => ({}));
}

export async function health() { return req("/health"); }
export async function ping() { return req("/api/ping"); }

/** Create a text incident */
export async function createIncident({ text, location }) {
  return req("/api/incidents", {
    method: "POST",
    body: JSON.stringify({
      text: text?.trim() || "",
      location, // {lat, lng} or null
    }),
  });
}

/** Upload a voice incident (Blob or File) */
export async function uploadVoice({ blob, location }) {
  const fd = new FormData();
  fd.append("audio", blob, "recording.webm");
  if (location?.lat && location?.lng) {
    fd.append("lat", String(location.lat));
    fd.append("lng", String(location.lng));
  }
  const r = await fetch(`${BASE}/api/incidents/voice`, {
    method: "POST",
    body: fd,
  });
  if (!r.ok) throw new Error(`Voice upload failed: ${r.status}`);
  return r.json();
}

/** Poll status for demo */
export async function getStatus(caseId) {
  return req(`/api/incidents/${encodeURIComponent(caseId)}/status`);
}