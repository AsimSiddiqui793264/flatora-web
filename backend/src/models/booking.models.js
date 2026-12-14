import mongoose, { Schema } from "mongoose";
import { STATUS } from "../constants.js";

const bookingSchema = new Schema(
  {
    prop: { type: Schema.Types.ObjectId, ref: "Property", required: true },
    tenant: { type: Schema.Types.ObjectId, ref: "User", required: true },
    phone: String,
    msg: String,
    status: { type: String, enum: Object.values(STATUS), default: STATUS.PENDING },
  },
  { timestamps: true }
);

export const Booking = mongoose.model("Booking", bookingSchema);
