// src/hooks/useOfflineQueue.js
import { useEffect, useState } from "react";
import { post } from "../lib/api.js";

const STORAGE_KEY = "offlineReports";

export function useOfflineQueue() {
  const [queue, setQueue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
  }, [queue]);

  async function flushQueue() {
    if (!navigator.onLine || queue.length === 0) return;

    const remaining = [];

    for (const item of queue) {
      try {
        if (item.type === "text") {
          await post("/api/report", item.payload);
        } else if (item.type === "voice") {
          // We send JSON: { audioBase64, lang, coords }
          await post("/api/report", item.payload);
        }
      } catch {
        remaining.push(item); // keep if it fails
      }
    }

    setQueue(remaining);
  }

  useEffect(() => {
    window.addEventListener("online", flushQueue);
    flushQueue(); // try once on mount
    return () => window.removeEventListener("online", flushQueue);
  }, [queue, flushQueue]);

  function enqueueText(payload) {
    setQueue((q) => [...q, { type: "text", payload }]);
  }

  /**
   * Enqueue a voice report.
   * @param {{ audioBase64: string, lang?: string, coords?: {lat:number,lng:number} }} payload
   */
  function enqueueVoice(payload) {
    setQueue((q) => [...q, { type: "voice", payload }]);
  }

  return {
    enqueueText,
    enqueueVoice,
    flushQueue,
    isOffline: !navigator.onLine,
  };
}