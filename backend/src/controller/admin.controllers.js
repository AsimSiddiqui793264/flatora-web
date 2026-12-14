import { User } from "../models/user.models.js";
import { Property } from "../models/property.models.js";
import { ROLES, VERIFICATION } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signedDocumentUrl } from "../utils/cloudinary.js";
import { notifyChange } from "../utils/socket.js";

const listBrokers = asyncHandler(async (_req, res) => res.json(new ApiResponse(200, await User.find({ role: ROLES.BROKER }).sort("-createdAt"))));

const getBrokerDocument = asyncHandler(async (req, res) => {
  const broker = await User.findById(req.params.id);
  if (!broker?.docId) throw new ApiError(404, "No document submitted");
  res.json(new ApiResponse(200, { url: signedDocumentUrl(broker) }));
});

const reviewBroker = asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  const broker = await User.findOne({ _id: req.params.id, role: ROLES.BROKER });
  if (!broker) throw new ApiError(404, "Broker not found");
  if (![VERIFICATION.VERIFIED, VERIFICATION.REJECTED].includes(status)) throw new ApiError(400, "Invalid status");
  if (status === VERIFICATION.VERIFIED && !broker.docId) throw new ApiError(400, "No document submitted yet");
  if (status === VERIFICATION.REJECTED) {
    await Property.deleteMany({ broker: broker._id });
    const deletion = await broker.deleteOne();
    if (!deletion.deletedCount) throw new ApiError(404, "Broker not found");
    notifyChange();
    return res.json(new ApiResponse(200, { id: broker._id, deleted: true }, "Broker rejected and account and properties deleted"));
  }
  broker.ver = status;
  broker.verNote = note || "";
  await broker.save();
  notifyChange();
  res.json(new ApiResponse(200, broker, `Broker ${status.toLowerCase()}`));
});

export { listBrokers, getBrokerDocument, reviewBroker };
