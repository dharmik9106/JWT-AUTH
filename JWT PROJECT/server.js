import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

console.log("JWT_SECRET =", process.env.JWT_SECRET);

import HttpError from "./middleware/HttpError.js";
import connectDB from "./config/db.js";
import userRouter from "./Route/userRoutes.js";

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/user", userRouter);

app.get("/", (req, res) => {
  res.json({ message: "Hello from server" });
});

// 404 Route
app.use((req, res, next) => {
  next(new HttpError("Requested route not found", 404));
});

// Error Handler
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res.status(error.statusCode || 500).json({
    message: error.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

startServer();