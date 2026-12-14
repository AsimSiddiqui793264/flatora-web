import { Viewing } from "../models/viewing.models.js";
import { Property } from "../models/property.models.js";
import { ROLES, STATUS } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { notifyChange } from "../utils/socket.js";

const populate = [{ path: "prop", select: "title broker" }, { path: "tenant", select: "name phone" }];

const getViewings = asyncHandler(async (req, res) => {
  let filter = { tenant: req.user._id };
  if (req.user.role === ROLES.BROKER) {
    const ids = (await Property.find({ broker: req.user._id }).select("_id")).map((p) => p._id);
    filter = { prop: { $in: ids } };
  }
  res.json(new ApiResponse(200, await Viewing.find(filter).populate(populate).sort("-createdAt")));
});

const createViewing = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.body.prop);
  if (!property || !property.active) throw new ApiError(404, "Property unavailable");
  const viewing = await Viewing.create({ prop: property._id, tenant: req.user._id, phone: req.user.phone, msg: req.body.msg });
  notifyChange();
  res.status(201).json(new ApiResponse(201, viewing, "Viewing request sent"));
});

const updateViewingStatus = asyncHandler(async (req, res) => {
  const viewing = await Viewing.findById(req.params.id).populate("prop");
  const { status } = req.body;
  if (!viewing) throw new ApiError(404, "Viewing request not found");
  if (String(viewing.prop.broker) !== String(req.user._id) || ![STATUS.APPROVED, STATUS.REJECTED].includes(status)) throw new ApiError(403, "Not allowed");
  viewing.status = status;
  await viewing.save();
  notifyChange();
  res.json(new ApiResponse(200, viewing, `Viewing ${status.toLowerCase()}`));
});

export { getViewings, createViewing, updateViewingStatus };
