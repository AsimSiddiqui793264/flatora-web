import { Router } from "express";
import { getBookings, createBooking, updateBookingStatus } from "../controller/booking.controllers.js";
import { verifyJWT, authorizeRoles } from "../middlewares/authentication.middlewares.js";

const router = Router();
router.use(verifyJWT);

router.route("/").get(getBookings).post(authorizeRoles("tenant"), createBooking);
router.route("/:id").patch(authorizeRoles("tenant", "broker"), updateBookingStatus);

export default router;
