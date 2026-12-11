
import multer from "multer";
import { Readable } from "node:stream";
import cloudinary from "../config/cloudinary.js";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and WebP images are allowed"));
  }
};

const multerUpload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
}).single("image");

const uploadProjectImage = (req, res, next) => {
  multerUpload(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    req.body = req.body || {};

    console.log("FORM DATA FIELDS:", Object.keys(req.body));
console.log("IMAGE FILE RECEIVED:", Boolean(req.file));

    // No new image supplied; continue normally.
    if (!req.file) {
        console.log("CLOUDINARY IMAGE URL ADDED:", Boolean(req.body.image));
      return next();
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "alexonetech-portfolio",
        resource_type: "image",
        transformation: [
          {
            width: 1600,
            height: 1200,
            crop: "limit",
            quality: "auto",
            fetch_format: "auto"
          }
        ]
      },
      (uploadError, result) => {
        if (uploadError) {
          console.error("Cloudinary upload error:", uploadError.message);

          return res.status(500).json({
            success: false,
            message: "Image upload failed"
          });
        }

        req.body.image = result.secure_url;
        next();
      }
    );

    Readable.from(req.file.buffer).pipe(uploadStream);
  });
};

export default uploadProjectImage;
