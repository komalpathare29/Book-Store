import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bookRoutes from "./routes/bookRoutes.js";
import { PORT, mongoDBURL } from "./config.js";

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// ✅ CORS: Allow frontend (Vite) to access backend
app.use(
  cors({
    origin: "http://localhost:5173", // Vite default port
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);

// ✅ API Routes
app.use("/books", bookRoutes);

// ✅ Optional test route
app.get("/", (req, res) => {
  res.send("📚 Welcome to the BookStore API!");
});

// ✅ MongoDB Connection and Server Start
console.log("⏳ Connecting to MongoDB...");

mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("✅ Connected to MongoDB database");
    app.listen(PORT, () => {
      console.log(`🚀 Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error.message);
  });
