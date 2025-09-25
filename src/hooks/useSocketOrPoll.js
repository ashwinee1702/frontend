// src/hooks/useSocketOrPoll.js
import { useEffect, useRef, useState } from "react";
import { socket } from "../lib/socket.js";

export function useSocketOrPoll(caseId) {
  const [status, setStatus] = useState("Pending");
  const [traces, setTraces] = useState([]);
  const modeRef = useRef("socket");

  useEffect(() => {
    if (!caseId) return;

    const onIncident = (report) => {
      if (report.caseId === caseId) {
        setStatus(report.status || "Pending");
      }
    };

    const onTrace = (data) => {
      if (data.incidentId === caseId) {
        setTraces((prev) => [...prev, data]);
      }
    };

    socket.on("incident-updated", onIncident);
    socket.on("trace-step", onTrace);

    // If socket disconnects, we still keep showing the last status.
    const onDisconnect = () => { modeRef.current = "socket"; };
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("incident-updated", onIncident);
      socket.off("trace-step", onTrace);
      socket.off("disconnect", onDisconnect);
    };
  }, [caseId]);

  return { status, traces, mode: modeRef.current };
}