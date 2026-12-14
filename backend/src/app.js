import express from "express";
import cors from "cors";
import authRouter from "./router/auth.router.js";
import userRouter from "./router/user.router.js";
import propertyRouter from "./router/property.router.js";
import bookingRouter from "./router/booking.router.js";
import viewingRouter from "./router/viewing.router.js";
import uploadRouter from "./router/upload.router.js";
import adminRouter from "./router/admin.router.js";
import { errorHandler } from "./middlewares/error.middlewares.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/properties", propertyRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/viewings", viewingRouter);
app.use("/api/uploads", uploadRouter);
app.use("/api/admin", adminRouter);
app.use(errorHandler);

export default app;
