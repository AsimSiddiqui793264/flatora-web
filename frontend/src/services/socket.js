import { io } from "socket.io-client";
import { apiBase } from "./api.js";

// Calls onChange whenever any user changes data, so every open tab stays current.
export const listenForChanges = (onChange) => {
  const socket = io(apiBase || undefined);
  socket.on("changed", onChange);
  return () => socket.close();
};
