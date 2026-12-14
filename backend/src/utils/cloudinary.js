import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadBuffer = (file, options) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(options, (err, result) => (err ? reject(err) : resolve(result))).end(file.buffer);
  });

// Private verification documents are opened only through short signed links.
export const signedDocumentUrl = (user) =>
  cloudinary.url(user.docId, {
    resource_type: user.docRes,
    type: "authenticated",
    sign_url: true,
    secure: true,
    ...(user.docRes !== "raw" && user.docFmt ? { format: user.docFmt } : {}),
  });
