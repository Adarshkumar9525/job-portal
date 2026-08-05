import multer from "multer";

// Configure multer with memory storage (for uploading directly to Cloudinary)
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max file size limit
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/jpg",
    ];

    if (
      allowedMimes.includes(file.mimetype) ||
      /\.(pdf|png|jpg|jpeg|webp)$/i.test(file.originalname)
    ) {
      cb(null, true);
    } else {
      cb(
        new Error(
          "Only PDF documents and image files (PNG, JPG, WEBP) are allowed!"
        ),
        false
      );
    }
  },
});

export default upload;
