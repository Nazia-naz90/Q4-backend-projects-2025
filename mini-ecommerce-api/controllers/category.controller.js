// controllers\category.controller.js
const { eq, or, like } = require("drizzle-orm");
const db = require("../db/mydb");
const categoryTable = require("../models/category.model");
const productTable = require("../models/product.model");
// const productTable = require('../models/product.model');

// --------- Get All Category Controller ----
exports.getAllCategories = async (req, res) => {
  try {
    const { search, id } = req.query;
    let query = db.select().from(categoryTable);

    if (id) {
      query = query.where(eq(categoryTable.id, id));
    } else if (search) {
      query = query.where(
        or(
        like(categoryTable.name, `%${search}%`)
      ));
    }
    const result = await query;
    return res.status(200).json({
      message: "✅ Category Fetched Successfully...!",
      result: result,
    });
  } catch (error) {
    console.error("🚫 Error Fetching Category ....!", error);
    return res
      .status(500)
      .json({ message: "🚫 Error Fetching Category ....!" });
  }
};

// --------- Create Category Controller -----
exports.createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    let result = await db
      .insert(categoryTable)
      .values({ name, description })
      .returning();
    return res.status(201).json({
      message: "✅ Category Created Successfully...!",
      result: result,
    });
  } catch (error) {
    console.error("🚫 Error Creating Category ....!", error);
    return res.status(500).json({ message: "🚫 Error Creating Category:" });
  }
};

// ---------- Update Category Controller -----
exports.updateCategoryByID = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    // Build update object with only provided fields
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;

    // Check if there's anything to update
    if (Object.keys(updateData).length === 0) {
      return res
        .status(400)
        .json({ message: "🚫 No fields to update provided!" });
    }

    const result = await db
      .update(categoryTable)
      .set(updateData)
      .where(eq(categoryTable.id, id))
      .returning();

    res.status(200).json({
      message: "✅ Category Updated Successfully...!",
      result: result,
    });
  } catch (error) {
    console.error("🚫 Error Updating Category....!", error);
    return res.status(500).json({ message: "🚫 Error Updating Category...!" });
  }
};

// ---------- Delete Category Controller -----
exports.deleteCategoryByID = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await db.select()
    .from(productTable)
    .where(eq(productTable.categoryId, id));

    if (products.length > 0){
      return res
      .status(400)
      .json({method:`🚫 You can not delete a category that has ${products.length} associated products. You should delete those products first...!`})
    }
    const result = await db 
    .delete(categoryTable)
    .where(eq(categoryTable.id, id))
    .returning();

    return res
    .status(200)
    .json({
      message:"✅ Category has been deleted successfully...!",
      result:result
    })

  } catch (error) {
    console.error("🚫 Error Deleting Category...! ",error)
    return res.status(500).json({message:"🚫 Error Deleting Category...!"})
}}
