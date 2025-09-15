// controllers/expenseController.js
const db = require("../config/firebase");
const {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
} = require("firebase/firestore");

// Reference to "expenses" collection
const expensesRef = collection(db, "expenses");

// Get all expenses
const getExpenses = async (req, res, next) => {
  try {
    const snapshot = await getDocs(expensesRef);
    const expenses = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.json(expenses);
  } catch (err) {
    next(err);
  }
};

// Add a new expense
const addExpense = async (req, res, next) => {
  try {
    const data = req.body;
    const docRef = await addDoc(expensesRef, data);
    res.status(201).json({ id: docRef.id, ...data });
  } catch (err) {
    next(err);
  }
};

// Update an expense
const updateExpense = async (req, res, next) => {
  try {
    const expenseId = req.params.id;
    const expenseDoc = doc(db, "expenses", expenseId);
    await updateDoc(expenseDoc, req.body);
    res.json({ id: expenseId, ...req.body });
  } catch (err) {
    next(err);
  }
};

// Delete an expense
const deleteExpense = async (req, res, next) => {
  try {
    const expenseId = req.params.id;
    const expenseDoc = doc(db, "expenses", expenseId);
    await deleteDoc(expenseDoc);
    res.json({ message: "Expense deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getExpenses, addExpense, updateExpense, deleteExpense };
