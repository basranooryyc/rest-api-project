// routes/incomeRoutes.js
const express = require("express");
const { getIncome, addIncome, updateIncome, deleteIncome } = require("../controllers/incomeController");

const router = express.Router();

// Define routes
router.get("/", getIncome);         // GET all income
router.post("/", addIncome);        // Add new income
router.put("/:id", updateIncome);   // Update income by ID
router.delete("/:id", deleteIncome);// Delete income by ID

module.exports = router;
