import { VERIFICATION } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadBuffer } from "../utils/cloudinary.js";
import { notifyChange } from "../utils/socket.js";

const getMe = asyncHandler(async (req, res) => res.json(new ApiResponse(200, req.user)));

const updateMe = asyncHandler(async (req, res) => {
  for (const key of ["name", "phone", "agency", "addr", "areas", "years", "bio"]) {
    if (req.body[key] !== undefined) req.user[key] = req.body[key];
  }
  await req.user.save();
  notifyChange();
  res.json(new ApiResponse(200, req.user, "Changes saved"));
});

const uploadVerificationDocument = asyncHandler(async (req, res) => {
  const file = req.file;
  if (!file || !/^(image\/|application\/pdf)/.test(file.mimetype)) throw new ApiError(400, "Upload an image or a PDF");
  if (file.size > 5 * 1024 * 1024) throw new ApiError(400, "File must be under 5 MB");
  const result = await uploadBuffer(file, { folder: "flatora-private", type: "authenticated", resource_type: "auto" });
  Object.assign(req.user, { docKind: req.body.docKind || "CNIC", docId: result.public_id, docRes: result.resource_type, docFmt: result.format, verNote: "" });
  if (req.user.ver !== VERIFICATION.VERIFIED) req.user.ver = VERIFICATION.PENDING;
  await req.user.save();
  notifyChange();
  res.json(new ApiResponse(200, req.user, "Document submitted for review"));
});

export { getMe, updateMe, uploadVerificationDocument };
