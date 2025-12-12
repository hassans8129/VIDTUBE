import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) {
      console.log("No local file path provided");
      return null;
    }

    // Check if file exists locally
    if (!fs.existsSync(localFilePath)) {
      console.log(`File does not exist at path: ${localFilePath}`);
      return null;
    }

    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });

    if (!response || !response.url) {
      console.log("Cloudinary upload failed - no response or URL");
      return null;
    }

    console.log(`File uploaded to Cloudinary: ${response.url}`);

    // Delete local file after upload
    try {
      fs.unlinkSync(localFilePath);
      console.log("Local file deleted successfully");
    } catch (unlinkError) {
      console.log("Error deleting local file:", unlinkError);
    }

    return response;
  } catch (error) {
    console.error("Cloudinary upload error:", error);

    // Delete local file in case of error
    try {
      if (fs.existsSync(localFilePath)) {
        fs.unlinkSync(localFilePath);
        console.log("Local file deleted after upload error");
      }
    } catch (unlinkError) {
      console.log("Error deleting local file after upload error:", unlinkError);
    }

    return null;
  }
};

const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    console.log("Deleted from cloudinary, public ID:", publicId);
  } catch (error) {
    console.log("Error deleting from cloudinary", error);
    return null;
  }
};

export { uploadOnCloudinary, deleteFromCloudinary };
