import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

// COMMON MIDDLEWARE --> THESE ARE IN BETWEEN CONGIGURATIONS SO WE CAN DO SOMETHING IN WHILE ITS IN BETWEEN
app.use(express.json({ limit: "16kb" })); //ALL THE JSON DATA IS ALLOWED TO COME IN BUT WITH A LIMIT
app.use(express.urlencoded({ extended: true, limit: "16kb" })); //DO YOU WANT DATA TO COME UP IN URL ENCCODED FORMAT, FOR EXAMPLE IN URL BAR WHEN A SPACCE HITS WITH A SPACE IT NOT A SPCAE, IT A %20 THAT COMES UP ON TO THE SERVER
app.use(express.static("public")); // TO SERVER SOME IMAGES, CSS SOME ASSETS
app.use(cookieParser());

//-----Import Routes-----
import healthcheckRouter from "./routes/healthcheck.routes.js";
import userRouter from "./routes/user.routes.js";

//-----Routes-----

app.use("/api/v1/healthcheck", healthcheckRouter);
app.use("/api/v1/users", userRouter);

export { app };
