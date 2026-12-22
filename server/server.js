import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/database.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
}));

app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "TA Notes API is running",
    status: "success",
  });
});

// Database health check
app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");

    res.json({
      status: "success",
      message: "Express and MySQL connected successfully",
    });
  } catch (error) {
    console.error("Database error:", error.message);

    res.status(500).json({
      status: "error",
      message: "Database connection failed",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`TA Notes API running on http://localhost:${PORT}`);
});