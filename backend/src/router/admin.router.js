import { Router } from "express";
import { listBrokers, getBrokerDocument, reviewBroker } from "../controller/admin.controllers.js";
import { verifyJWT, authorizeRoles } from "../middlewares/authentication.middlewares.js";

const router = Router();
router.use(verifyJWT, authorizeRoles("admin"));

router.route("/brokers").get(listBrokers);
router.route("/brokers/:id").patch(reviewBroker);
router.route("/brokers/:id/document").get(getBrokerDocument);

export default router;
