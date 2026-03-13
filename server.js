require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const analyticsRoutes = require("./routes/analytics.routes");

const app = express();

app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.error("MongoDB Error:", err));

// routes
app.use("/analytics", analyticsRoutes);

// health check route
app.get("/", (req, res) => {
  res.json({ message: "BeatHub Analytics API running" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});