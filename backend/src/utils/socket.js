import { Server } from "socket.io";

let io;

export const initSocket = (server) => {
  io = new Server(server, { cors: { origin: process.env.CLIENT_URL || true } });
};

// Tells every open browser tab to reload its data.
export const notifyChange = () => io?.emit("changed");
