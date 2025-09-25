// src/lib/socket.js
import { io } from "socket.io-client";

const URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:8000";

export const socket = io(URL, {
  transports: ["websocket"],   // force websocket
  autoConnect: true,           // connect as soon as created
  reconnection: true,          // retry on failure
});