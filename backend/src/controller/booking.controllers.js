import { Booking } from "../models/booking.models.js";
import { Property } from "../models/property.models.js";
import { Viewing } from "../models/viewing.models.js";
import { ROLES, STATUS } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { notifyChange } from "../utils/socket.js";

const populate = [{ path: "prop", select: "title broker" }, { path: "tenant", select: "name phone" }];

const getBookings = asyncHandler(async (req, res) => {
  let filter = { tenant: req.user._id };
  if (req.user.role === ROLES.BROKER) {
    const ids = (await Property.find({ broker: req.user._id }).select("_id")).map((p) => p._id);
    filter = { prop: { $in: ids } };
  }
  res.json(new ApiResponse(200, await Booking.find(filter).populate(populate).sort("-createdAt")));
});

const createBooking = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.body.prop);
  if (!property || !property.active) throw new ApiError(404, "Property unavailable");
  if (property.perm && !(await Viewing.exists({ prop: property._id, tenant: req.user._id, status: STATUS.APPROVED }))) {
    throw new ApiError(403, "Viewing approval required first");
  }
  const booking = await Booking.create({ prop: property._id, tenant: req.user._id, phone: req.body.phone || req.user.phone, msg: req.body.msg });
  notifyChange();
  res.status(201).json(new ApiResponse(201, booking, "Booking request sent"));
});

const updateBookingStatus = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("prop");
  const { status } = req.body;
  if (!booking) throw new ApiError(404, "Booking not found");
  if (req.user.role === ROLES.TENANT) {
    if (String(booking.tenant) !== String(req.user._id) || status !== STATUS.CANCELLED || booking.status !== STATUS.PENDING) throw new ApiError(403, "Not allowed");
  } else if (String(booking.prop.broker) !== String(req.user._id) || ![STATUS.ACCEPTED, STATUS.REJECTED, STATUS.COMPLETED].includes(status)) {
    throw new ApiError(403, "Not allowed");
  }
  booking.status = status;
  await booking.save();
  notifyChange();
  res.json(new ApiResponse(200, booking, `Booking ${status.toLowerCase()}`));
});

export { getBookings, createBooking, updateBookingStatus };
