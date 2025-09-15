// controllers/userController.js
const db = require("../config/firebase");
const {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
} = require("firebase/firestore");

// Reference to "users" collection
const usersRef = collection(db, "users");

// Get all users
const getUsers = async (req, res, next) => {
  try {
    const snapshot = await getDocs(usersRef);
    const users = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// Add a new user
const addUser = async (req, res, next) => {
  try {
    const data = req.body; // data sent in request
    const docRef = await addDoc(usersRef, data);
    res.status(201).json({ id: docRef.id, ...data });
  } catch (err) {
    next(err);
  }
};

// Update a user
const updateUser = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const userDoc = doc(db, "users", userId);
    await updateDoc(userDoc, req.body);
    res.json({ id: userId, ...req.body });
  } catch (err) {
    next(err);
  }
};

// Delete a user
const deleteUser = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const userDoc = doc(db, "users", userId);
    await deleteDoc(userDoc);
    res.json({ message: "User deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getUsers, addUser, updateUser, deleteUser };
