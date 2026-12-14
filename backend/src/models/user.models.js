import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ROLES, VERIFICATION } from "../constants.js";

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: Object.values(ROLES), default: ROLES.TENANT },
    phone: String,
    agency: String,
    addr: String,
    areas: String,
    years: Number,
    bio: String,
    ver: { type: String, enum: Object.values(VERIFICATION), default: VERIFICATION.NOT_SUBMITTED },
    verNote: String,
    docKind: String,
    docId: String,
    docRes: String,
    docFmt: String,
    resetHash: String,
    resetExp: Date,
  },
  { timestamps: true }
);

userSchema.virtual("hasDoc").get(function () {
  return Boolean(this.docId);
});

userSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    for (const key of ["password", "docId", "docRes", "docFmt", "resetHash", "resetExp", "__v", "id"]) delete ret[key];
    return ret;
  },
});

userSchema.pre("save", async function () {
  if (this.isModified("password")) this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordCorrect = function (password) {
  return bcrypt.compare(password, this.password);
};

userSchema.methods.generateToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const User = mongoose.model("User", userSchema);
