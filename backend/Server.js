import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import staffRoutes from "./routes/staffRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import packageRoutes from "./routes/packageRoute.js";
import transactionRoutes from "./routes/transactionRoute.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import leaveRoutes from "./routes/leaveRoutes.js"; // ✅ You missed this before!

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Mount routes
app.use("/api/staffs", staffRoutes);
app.use("/api/users", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/transaction", transactionRoutes);
app.use("/api", feedbackRoutes);
app.use("/api/leave", leaveRoutes); // ✅ Mount the leave routes separately!

const port = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Database connection
mongoose
  .connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Database connected"))
  .catch((err) => console.error("❌ Database connection failed:", err));

// Server start
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
