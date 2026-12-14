import { Router } from "express";
import { getViewings, createViewing, updateViewingStatus } from "../controller/viewing.controllers.js";
import { verifyJWT, authorizeRoles } from "../middlewares/authentication.middlewares.js";

const router = Router();
router.use(verifyJWT);

router.route("/").get(getViewings).post(authorizeRoles("tenant"), createViewing);
router.route("/:id").patch(authorizeRoles("broker"), updateViewingStatus);

export default router;
