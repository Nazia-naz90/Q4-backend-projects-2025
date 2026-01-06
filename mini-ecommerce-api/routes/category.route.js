// routes\category.route.js
const express = require("express");
const {
  getAllCategories,
  createCategory,
  updateCategoryByID,
  deleteCategoryByID
} = require("../controllers/category.controller");
const {getCategoryValidateMiddleware,
       CreateCategoryValidateMiddleware,
       updateCategoryValidateMiddleware,
       deleteCategoryValidateMiddleware
} = require("../middlewares/category.validation.middleware")

const router = express.Router();

// ---------- Get Categories -----------
// GET /api/v1/category
router.get("/", getCategoryValidateMiddleware ,getAllCategories);

// ---------- Create Categories -----------
// POST /api/v1/category
router.post("/", CreateCategoryValidateMiddleware ,createCategory);

// ---------- PATCH/Update Categories -----------
//PATCH /api/v1/category/:id
router.patch("/:id",updateCategoryValidateMiddleware,updateCategoryByID);

// ----------- DELETE Category By ID -----------
// DELETE /api/v1/category/:id
router.delete("/:id",deleteCategoryValidateMiddleware,deleteCategoryByID);

module.exports = router;
