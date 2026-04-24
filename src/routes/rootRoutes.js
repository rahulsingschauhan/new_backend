import express from "express";
import userRoutes from "./userRoutes.js";

const router = express.Router();

// Health check endpoint
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

// Mount user routes
router.use("/users", userRoutes);

export default router;