const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const ticketRoutes = require("./routes/ticketRoutes");

const app = express();

// 🔹 Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// // 🔹 MongoDB connection
// mongoose.connect("mongodb://127.0.0.1:27017/tickets");

// mongoose.connection.on("connected", () => {
//   console.log("✅ MongoDB connected");
// });

// 🔹 Routes
app.use("/api/tickets", ticketRoutes);

module.exports = app;