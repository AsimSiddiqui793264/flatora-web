import crypto from "crypto";
import { User } from "../models/user.models.js";
import { ROLES } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendMail } from "../utils/mailer.js";

const sha256 = (value) => crypto.createHash("sha256").update(value).digest("hex");

const register = asyncHandler(async (req, res) => {
  const { name, email, phone, password, role, agency, addr, areas, years, bio } = req.body;
  if (!name || !email || !password) throw new ApiError(400, "Name, email and password are required");
  if (password.length < 6) throw new ApiError(400, "Password needs 6+ characters");
  const user = await User.create({
    name, email, phone, password, agency, addr, areas, years, bio,
    role: role === ROLES.BROKER ? ROLES.BROKER : ROLES.TENANT,
  });
  res.status(201).json(new ApiResponse(201, { token: user.generateToken(), user }, "Registered"));
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: (email || "").toLowerCase().trim() });
  if (!user || !(await user.isPasswordCorrect(password || ""))) throw new ApiError(401, "Wrong email or password");
  res.json(new ApiResponse(200, { token: user.generateToken(), user }, "Signed in"));
});

const forgotPassword = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: (req.body.email || "").toLowerCase().trim() });
  if (user) {
    const token = crypto.randomBytes(32).toString("hex");
    user.resetHash = sha256(token);
    user.resetExp = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();
    const link = `${process.env.CLIENT_URL || "http://localhost:5173"}/reset-password/${token}`;
    await sendMail({ to: user.email, subject: "Reset your Flatora password", text: `Open this link within 1 hour to choose a new password:\n${link}` });
  }
  // Same answer whether or not the email exists, so accounts cannot be guessed.
  res.json(new ApiResponse(200, null, "If that email is registered, a reset link has been sent"));
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token = "", password = "" } = req.body;
  if (password.length < 6) throw new ApiError(400, "Password needs 6+ characters");
  const user = await User.findOne({ resetHash: sha256(token), resetExp: { $gt: new Date() } });
  if (!user) throw new ApiError(400, "This reset link is invalid or has expired");
  user.password = password;
  user.resetHash = undefined;
  user.resetExp = undefined;
  await user.save();
  res.json(new ApiResponse(200, null, "Password updated"));
});

export { register, login, forgotPassword, resetPassword };
