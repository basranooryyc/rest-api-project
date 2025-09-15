// routes/expenseRoutes.js
const express = require("express");
const { getExpenses, addExpense, updateExpense, deleteExpense } = require("../controllers/expenseController");

const router = express.Router();

// Define routes
router.get("/", getExpenses);         // GET all expenses
router.post("/", addExpense);         // Add new expense
router.put("/:id", updateExpense);    // Update expense by ID
router.delete("/:id", deleteExpense); // Delete expense by ID

module.exports = router;
