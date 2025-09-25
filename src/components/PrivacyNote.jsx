// =============================
// src/components/PrivacyNote.jsx
// Minimal PII banner
// =============================
import React from "react";


export default function PrivacyNote() {
return (
<div className="privacy-note" role="note">
🔒 We only collect what's needed to dispatch help (emergency type, coarse location, and your message). Your exact phone/email is not required. Keys are stored in server-side env vars.
</div>
);
}