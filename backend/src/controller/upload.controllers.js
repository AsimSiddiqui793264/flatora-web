import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadBuffer } from "../utils/cloudinary.js";

const uploadAll = async (files, kind, maxBytes) => {
  if (!files?.length) throw new ApiError(400, "No file received");
  for (const f of files) {
    if (!f.mimetype.startsWith(`${kind}/`)) throw new ApiError(400, `Please choose ${kind} files only`);
    if (f.size > maxBytes) throw new ApiError(400, `Each ${kind} must be under ${maxBytes / 1024 / 1024} MB`);
  }
  return Promise.all(files.map((f) => uploadBuffer(f, { folder: "flatora", resource_type: kind }).then((r) => r.secure_url)));
};

const uploadImages = asyncHandler(async (req, res) => res.json(new ApiResponse(200, await uploadAll(req.files, "image", 5 * 1024 * 1024))));
const uploadVideo = asyncHandler(async (req, res) => res.json(new ApiResponse(200, (await uploadAll(req.file ? [req.file] : [], "video", 60 * 1024 * 1024))[0])));

export { uploadImages, uploadVideo };
