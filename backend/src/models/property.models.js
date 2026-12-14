import mongoose, { Schema } from "mongoose";
import { CATEGORIES, TENANT_TYPES } from "../constants.js";

const propertySchema = new Schema(
  {
    broker: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    cat: { type: String, enum: CATEGORIES, required: true },
    tt: { type: String, enum: TENANT_TYPES, required: true },
    desc: String,
    rent: { type: Number, required: true, min: 0 },
    adv: { type: Number, default: 0 },
    fee: { type: Number, default: 0 },
    rooms: Number,
    bed: Number,
    bath: Number,
    fur: { type: Number, default: 2 },
    el: { type: Number, default: 0 },
    water: { type: Number, default: 0 },
    gas: { type: Number, default: 0 },
    am: [String],
    extra: String,
    address: String,
    area: { type: String, required: true },
    city: { type: String, required: true },
    lat: Number,
    lng: Number,
    perm: { type: Number, default: 0 },
    imgs: [String],
    video: String,
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Property = mongoose.model("Property", propertySchema);
