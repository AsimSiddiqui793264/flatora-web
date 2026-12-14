import "dotenv/config";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import http from "http";
import app from "./app.js";
import connectDB from "./db/index.js";
import { ensureAdmin, seedDemoData } from "./db/seed.js";
import { initSocket } from "./utils/socket.js";

const start = async () => {
  await connectDB();
  await ensureAdmin();
  await seedDemoData();
  const server = http.createServer(app);
  initSocket(server);
  server.listen(process.env.PORT || 5000, () => console.log(`API ready on port ${process.env.PORT || 5000}`));
};

start().catch((err) => {
  console.error("Startup failed:", err.message);
  process.exit(1);
});
