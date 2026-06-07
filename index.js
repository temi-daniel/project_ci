const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Autonomous Release Orchestration Platform",
    status: "Running"
  });
});

// Health Check Route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    timestamp: new Date(),
  });
});

// Version Route
app.get("/version", (req, res) => {
  res.json({
    version: process.env.APP_VERSION || "v1.0.0"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
