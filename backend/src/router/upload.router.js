import { Router } from "express";
import { uploadImages, uploadVideo } from "../controller/upload.controllers.js";
import { verifyJWT, authorizeRoles } from "../middlewares/authentication.middlewares.js";
import { upload } from "../middlewares/multer.middlewares.js";

const router = Router();
router.use(verifyJWT, authorizeRoles("broker"));

router.route("/images").post(upload.array("files", 4), uploadImages);
router.route("/video").post(upload.single("file"), uploadVideo);

export default router;
