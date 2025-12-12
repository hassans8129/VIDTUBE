// config/env.config.js
import dotenv from "dotenv";
dotenv.config();

// Verify Cloudinary env vars are loaded
console.log("Cloudinary Environment Variables Check:");
console.log(
  "CLOUDINARY_CLOUD_NAME:",
  process.env.CLOUDINARY_CLOUD_NAME ? "✓ Loaded" : "✗ Missing"
);
console.log(
  "CLOUDINARY_API_KEY:",
  process.env.CLOUDINARY_API_KEY ? "✓ Loaded" : "✗ Missing"
);
console.log(
  "CLOUDINARY_API_SECRET:",
  process.env.CLOUDINARY_API_SECRET ? "✓ Loaded" : "✗ Missing"
);
