// routes/userRoutes.js
const express = require("express");
const { getUsers, addUser, updateUser, deleteUser } = require("../controllers/userController");

const router = express.Router();

// Define routes
router.get("/", getUsers);        // GET all users
router.post("/", addUser);       // Add new user
router.put("/:id", updateUser);  // Update user by ID
router.delete("/:id", deleteUser); // Delete user by ID

module.exports = router;
