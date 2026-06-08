const express = require("express");
const cors = require("cors");
const analyzeRouter = require("../backend/routes/analyze");

const app = express();

app.use(cors());
app.use(express.json());

// Mount the api routes
app.use("/api/analyze", analyzeRouter);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", service: "token-manager-serverless-engine" });
});

module.exports = app;
