import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

const connectCloudinary = async () => {
  try {
    const cloud_name =
      process.env.CLOUDINARY_NAME ||
      process.env.CLOUDINARY_CLOUD_NAME ||
      "dv4nxt5wo";

    const api_key = process.env.CLOUDINARY_API_KEY || "943281926461479";
    const api_secret =
      process.env.CLOUDINARY_API_SECRET || "BrjUOGs7d6kfoVa76OQQuZW45Vs";

    cloudinary.config({
      cloud_name,
      api_key,
      api_secret,
    });

    console.log("✅ Cloudinary Configured Successfully:", cloud_name);
  } catch (error) {
    console.error("❌ Cloudinary Config Error:", error);
  }
};

export default connectCloudinary;
