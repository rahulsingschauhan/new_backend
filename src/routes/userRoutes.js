import express from "express";
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const userRouter = express.Router();

// Routes
userRouter.post("/", createUser);           // Create a new user
userRouter.get("/", getAllUsers);           // Get all users
userRouter.get("/:id", getUserById);        // Get user by ID
userRouter.put("/:id", updateUser);         // Update user
userRouter.delete("/:id", deleteUser);      // Delete user

export default userRouter;
