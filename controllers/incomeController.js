// controllers/incomeController.js
const db = require("../config/firebase");
const {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
} = require("firebase/firestore");

// Reference to "income" collection
const incomeRef = collection(db, "income");

// Get all income
const getIncome = async (req, res, next) => {
  try {
    const snapshot = await getDocs(incomeRef);
    const income = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.json(income);
  } catch (err) {
    next(err);
  }
};

// Add new income
const addIncome = async (req, res, next) => {
  try {
    const data = req.body;
    const docRef = await addDoc(incomeRef, data);
    res.status(201).json({ id: docRef.id, ...data });
  } catch (err) {
    next(err);
  }
};

// Update income
const updateIncome = async (req, res, next) => {
  try {
    const incomeId = req.params.id;
    const incomeDoc = doc(db, "income", incomeId);
    await updateDoc(incomeDoc, req.body);
    res.json({ id: incomeId, ...req.body });
  } catch (err) {
    next(err);
  }
};

// Delete income
const deleteIncome = async (req, res, next) => {
  try {
    const incomeId = req.params.id;
    const incomeDoc = doc(db, "income", incomeId);
    await deleteDoc(incomeDoc);
    res.json({ message: "Income deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getIncome, addIncome, updateIncome, deleteIncome };
