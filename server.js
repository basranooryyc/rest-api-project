const express = require("express");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON
app.use(express.json());

// Import routes
const userRoutes = require("./routes/userRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const incomeRoutes = require("./routes/incomeRoutes");

// Use routes
app.use("/users", userRoutes);
app.use("/expenses", expenseRoutes);
app.use("/income", incomeRoutes);

// Base route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Simple REST API",
    endpoints: {
      users: ["/users", "/users/:id"],
      expenses: ["/expenses", "/expenses/:id"],
      income: ["/income", "/income/:id"]
    }
  });
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
