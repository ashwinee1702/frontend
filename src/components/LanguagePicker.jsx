// =============================
// src/components/LanguagePicker.jsx
// Simple language selector + labels; falls back to en-US for STT
// =============================
import React from "react";


const LANGS = [
{ code: "auto", label: "Auto" },
{ code: "en-US", label: "English" },
{ code: "hi-IN", label: "Hindi" },
{ code: "ta-IN", label: "Tamil" },
{ code: "te-IN", label: "Telugu" },
{ code: "bn-IN", label: "Bengali" },
{ code: "ml-IN", label: "Malayalam" },
{ code: "mr-IN", label: "Marathi" },
{ code: "kn-IN", label: "Kannada" },
{ code: "gu-IN", label: "Gujarati" },
{ code: "pa-IN", label: "Punjabi" },
{ code: "ur-PK", label: "Urdu" },
];


export default function LanguagePicker({ value, onChange }) {
return (
<label className="lang-picker">
<span>Language</span>
<select value={value} onChange={(e) => onChange(e.target.value)}>
{LANGS.map((l) => (
<option key={l.code} value={l.code}>{l.label}</option>
))}
</select>
</label>
);
}