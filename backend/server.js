
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ApplyTrack backend is running!",
  });
});

const startServer = async () => {
  console.log("Connecting to MongoDB...");

  const isConnected = await connectDB();

  if (!isConnected) {
    console.log("Database unavailable. Server startup cancelled.");
    return;
  }

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
