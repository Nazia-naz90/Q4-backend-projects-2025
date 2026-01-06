// routes\product.route.js
const express = require("express");
const {
  getAllProducts,
  createProducts,
  updateProductsByID,
  deleteProductByID
} = require("../controllers/product.controller");

const {getAllProductsValidateMiddleWare,
       createProductsValidateMiddleWare,
       updateProductsValidateMiddleWare,
       deleteProductsValidateMiddleWare
} = require("../middlewares/product.validation.middleware");

const router = express.Router();

// ---------- Get Products -----------
// GET /api/v1/product
router.get("/",getAllProductsValidateMiddleWare ,getAllProducts);

// ---------- Created Products -----------
// POST /api/v1/product
router.post("/",createProductsValidateMiddleWare ,createProducts);


// ---------- Update Products -----------
// PATCH /api/v1/product/:id
router.patch("/:id",updateProductsValidateMiddleWare ,updateProductsByID);


// ---------- Delete Products -----------
// DELETE /api/v1/product/:id
router.delete("/:id",deleteProductsValidateMiddleWare , deleteProductByID);


module.exports = router;
