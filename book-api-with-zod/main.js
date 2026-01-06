// Main File
const express = require("express");
const { globalMiddleWare } = require("./middlewares/globalMiddleware");
const bookRoutes = require("./routes/book.routes");
const authorRoutes = require("./routes/author.routes")
const { timeStamp } = require("console");

const app = express();

const PORT = 8000;

// -------------- Middleware---
app.use(globalMiddleWare);
app.use(express.json());

// ----------------- Health Check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Book Store Api",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      books: "/api/v1/books",
      author: "/api/v1/authors",
    },
  });
});

// ------------- Get Health Api
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy...",
    timeStamp: new Date().toISOString(),
  });
});

// ----------------- Routes
app.use("/api/v1/books", bookRoutes);
app.use("/api/v1/authors", authorRoutes);

app.listen(PORT, () => {
  console.log("✅ Server is Running on PORT:8000");
});
