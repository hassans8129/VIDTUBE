// import dotenv from "dotenv";
// dotenv.config({
//   path: "./.env",
// });
import "./config/env.config.js";

import { app } from "./app.js";
import connectDB from "./db/index.js";

console.log("Loaded env - PORT:", process.env.PORT || "(none)");
console.log("Cloudinary envs:", {
  CLOUDINARY_CLOUD_NAME: !!process.env.CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY: !!process.env.CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET: !!process.env.CLOUDINARY_API_SECRET,
});

const PORT = process.env.PORT || 8001;

connectDB()
  .then(() =>
    app.listen(PORT, () => {
      console.log(`Server is running on  port ${PORT}`);
    })
  )
  .catch((err) => {
    console.log("MongoDB connection error ", err);
  });
