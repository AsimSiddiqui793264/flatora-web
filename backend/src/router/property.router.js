import { Router } from "express";
import { getProperties, createProperty, updateProperty, deleteProperty } from "../controller/property.controllers.js";
import { verifyJWT, authorizeRoles } from "../middlewares/authentication.middlewares.js";

const router = Router();
router.use(verifyJWT);

router.route("/").get(getProperties).post(authorizeRoles("broker"), createProperty);
router.route("/:id").put(authorizeRoles("broker"), updateProperty).delete(authorizeRoles("broker"), deleteProperty);

export default router;
