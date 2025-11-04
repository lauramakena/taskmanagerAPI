import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import tasksRoute from "./routes/tasks.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// Custom logger
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.originalUrl} at ${new Date().toLocaleTimeString()}`);
  next();
});

// Routes
app.use("/api/tasks", tasksRoute);

// Error handler
app.use(errorHandler);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas");
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.error("MongoDB connection error:", err));
