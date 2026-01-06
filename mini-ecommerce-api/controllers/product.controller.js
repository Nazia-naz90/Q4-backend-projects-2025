// controllers\product.controller.js

const db = require("../db/mydb");
const { eq, sql } = require("drizzle-orm");
const productTable = require("../models/product.model");
const categoryTable = require("../models/category.model");
// const categoryTable = require('../models/category.model');

// --------- Get All Products Controller ----
exports.getAllProducts = async (req, res) => {
  try {
    const { search, productId, categoryId } = req.query;
    let query = db.select().from(productTable);
    if (search) {
      query = query.where(
        sql`to_tsvector('english', ${productTable.name}) @@ plainto_tsquery('english', ${search})`
      );
    }
    if (productId) {
      query = query.where(eq(productTable.id, productId));
    }
    if (categoryId) {
      query = query.where(eq(productTable.categoryId, categoryId));
    }
    const result = await query;

    return res.status(200).json({
      message: "✅ Products Fetched Successfully...!",
      result: result,
    });
  } catch (error) {
    console.log("🚫 Error Fetching Products:", error);
    return res.status(500).json({ message: "🚫 Error Fetching Products:" });
  }
};

// --------- Create Products Controller ----
exports.createProducts = async (req, res) => {
  try {
    const { name, description, categoryId } = req.body;

    // Check if Category Exists
    const existCategory = db
      .select()
      .from(categoryTable)
      .where(categoryTable.id, categoryId)
      .limit(1);

    if (existCategory.length == 0) {
      return res.status(400).json({ message: "🚫 Category Not Found" });
    }
    const result = await db
      .insert(productTable)
      .values({ name, description, categoryId })
      .returning();

    return res.status(201).json({
      message: "✅ Product Created Successfully...!",
      result: result,
    });
  } catch (error) {
    console.error("🚫 Error Creating Product:", error);
    return res.status(500).json({ message: "🚫 Product Not Created...!" });
  }
};

// ------------ Update Product Controller ----
exports.updateProductsByID = async (req, res) => {
  try {
    const updateid = req.params.id;
    const { name, description, categoryId } = req.body;

    // Build update object with only provided fields

    let updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (categoryId !== undefined) updateData.categoryId = categoryId;

    // Check if there's anything to update
    if (Object.keys(updateData).length === 0) {
      return res
        .status(400)
        .json({ message: "🚫 No fields to update provided." });
    }

    const result = await db
      .update(productTable)
      .set(updateData)
      .where(eq(productTable.id, updateid))
      .returning();

    if (!result || result.length === 0) {
      return res.status(404).json({ message: "🚫 Product Not Found...!" });
    }
    return res.json({
      message: "✅ Product Updated Successfully...!",
      result: result[0],
    });
  } catch (error) {
    console.error("🚫 Error Updating Product:", error);
    return res.status(500).json({
      message: " 🚫 Error Updating Product...!",
    });
  }
};

// -------------- Delete Product Controller --------
exports.deleteProductByID = async (req, res) => {
  try {
    const deleteId = req.params.id;
    const result = await db
      .delete(productTable)
      .where(eq(productTable.id, deleteId))
      .returning();

    if (result.length == 0) {
        return res.status(404)
        .json({ message: "🚫 Product Not Found...!"})
    }
    return res.json({
        message: "✅ Product Deleted Successfully...!",
    })

  } catch (error) {
    console.error('🚫 Error Deleting Product...!', error)
    return res.status(500)
    .json({message: "🚫 Error in Deleting Product...!"})
  }
};
