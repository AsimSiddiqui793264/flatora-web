import { Router } from "express";
import { getMe, updateMe, uploadVerificationDocument } from "../controller/user.controllers.js";
import { verifyJWT, authorizeRoles } from "../middlewares/authentication.middlewares.js";
import { upload } from "../middlewares/multer.middlewares.js";

const router = Router();

router.route("/me").get(verifyJWT, getMe).put(verifyJWT, updateMe);
router.route("/me/document").post(verifyJWT, authorizeRoles("broker"), upload.single("file"), uploadVerificationDocument);

export default router;
