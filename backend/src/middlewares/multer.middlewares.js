import multer from "multer";

// Files stay in memory and are streamed straight to Cloudinary.
export const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 60 * 1024 * 1024 } });
