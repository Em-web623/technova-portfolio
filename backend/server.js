const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const contactRoutes = require("./routes/contactRoutes");
const projectRoutes = require("./routes/projectRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Load environment variables
dotenv.config();

// Connect database
connectDB();

const app = express();

// Middleware
app.use(cors());

app.use(express.json());

// Routes
app.use("/api/contact", contactRoutes);

app.use("/api/project", projectRoutes);
app.use("/api/admin", adminRoutes);

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TechNova backend is running 🚀",
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(5000,() => {
  console.log(`Server running on port 5000`);
});