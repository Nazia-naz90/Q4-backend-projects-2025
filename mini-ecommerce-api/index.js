// Main File: index.js
const express = require("express");
const { globalMiddleWare } = require("./middlewares/globalMiddleWare");
const productRoutes = require("./routes/product.route");
const categoryRoutes = require("./routes/category.route");

const { timeStamp } = require("console");

const app = express();

const PORT = 8000;
// ------------ Middleware -----------------
app.use(globalMiddleWare);
app.use(express.json());

// ------------ Health Check ----------
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Mini E-commerce API",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      product: "/api/v1/product",
      category: "/api/v1/category"
    },
  });
});

// --------- Get Health Api ---------
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "✅ Server is healthy...!",
    timeStamp: new Date().toISOString(),
  });
});

// --------------- Routes ---------
// ---- GET Route -----------
app.use("/api/v1/product", productRoutes);
app.use("/api/v1/category", categoryRoutes);


// ------------- Server -------------
app.listen(PORT, () => {
  console.log("✅ Server is Running on PORT:8000");
});
