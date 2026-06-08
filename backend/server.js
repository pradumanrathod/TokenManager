const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const analyzeRouter = require("./routes/analyze");

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for React frontend requests
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Ensure uploads folder exists to match the V1 folder structure
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Mount the analysis routes
app.use("/api/analyze", analyzeRouter);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", service: "log-processing-engine" });
});

app.listen(PORT, () => {
  console.log(`🚀 Log Processing Engine Server running on port ${PORT}`);
});
