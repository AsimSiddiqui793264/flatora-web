import { Property } from "../models/property.models.js";
import { Viewing } from "../models/viewing.models.js";
import { Booking } from "../models/booking.models.js";
import { PROPERTY_FIELDS, ROLES, STATUS, VERIFICATION } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { notifyChange } from "../utils/socket.js";

const pick = (body) => Object.fromEntries(PROPERTY_FIELDS.filter((key) => body[key] !== undefined).map((key) => [key, body[key]]));
const PRIVATE_FIELDS = ["desc", "address", "lat", "lng", "extra", "video"];

const getProperties = asyncHandler(async (req, res) => {
  const user = req.user;
  const approved = new Set((await Viewing.find({ tenant: user._id, status: STATUS.APPROVED })).map((v) => String(v.prop)));
  const list = await Property.find({ $or: [{ active: true }, { broker: user._id }] })
    .populate("broker", "name ver phone agency addr areas years bio")
    .sort("-createdAt");
  const data = list
    .filter((p) => p.broker?.ver === VERIFICATION.VERIFIED || String(p.broker?._id) === String(user._id))
    .map((p) => {
      const obj = p.toObject();
      // Listings that need broker approval stay hidden from a tenant until the viewing is approved.
      if (obj.perm && user.role === ROLES.TENANT && !approved.has(String(p._id))) {
        PRIVATE_FIELDS.forEach((key) => delete obj[key]);
        obj.imgs = obj.imgs.slice(0, 1);
        obj.hidden = true;
      }
      return obj;
    });
  res.json(new ApiResponse(200, data));
});

const createProperty = asyncHandler(async (req, res) => {
  if (req.user.ver !== VERIFICATION.VERIFIED) throw new ApiError(403, "Your broker account must be verified before you can list properties");
  const property = await Property.create({ ...pick(req.body), broker: req.user._id });
  notifyChange();
  res.status(201).json(new ApiResponse(201, property, "Property saved"));
});

const updateProperty = asyncHandler(async (req, res) => {
  const property = await Property.findOneAndUpdate({ _id: req.params.id, broker: req.user._id }, pick(req.body), { new: true, runValidators: true });
  if (!property) throw new ApiError(404, "Property not found");
  notifyChange();
  res.json(new ApiResponse(200, property, "Property saved"));
});

const deleteProperty = asyncHandler(async (req, res) => {
  const property = await Property.findOneAndDelete({ _id: req.params.id, broker: req.user._id });
  if (property) await Promise.all([Booking.deleteMany({ prop: property._id }), Viewing.deleteMany({ prop: property._id })]);
  notifyChange();
  res.json(new ApiResponse(200, null, "Property deleted"));
});

export { getProperties, createProperty, updateProperty, deleteProperty };
