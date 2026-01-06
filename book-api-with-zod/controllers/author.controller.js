// controllers\author.controller.js
const { sql, like, or, eq } = require("drizzle-orm");
const db = require("../db/index");
const authorTable = require("../models/author.model");
const bookTable = require("../models/book.model");

exports.getAllAuthors = async (req, res) => {
  try {
    const { search, id } = req.query;
    let query = db.select().from(authorTable);

    if (id) {
      query = query.where(eq(authorTable.id, id));
    } else if (search) {
      query = query.where(
        or(
          like(authorTable.firstName, `%${search}%`),
          like(authorTable.lastName, `%${search}%`),
          like(authorTable.email, `%${search}%`)
        )
      );
    }
    const result = await query;
    return res
      .status(200)
      .json({ message: "✅ Author Fetched Successfully...!", result: result });
  } catch (error) {
    console.error("🚫 Error Fetching Authors ....!");
    return res.status(500).json({ message: "🚫 Error Fetching Author ....!" });
  }
};

exports.createAuthor = async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;

    const result = await db
      .insert(authorTable)
      .values({ firstName, lastName, email })
      .returning();
    return res.status(201).json({
      message: "✅ Author has been created successfully ....",
      result: result,
    });
  } catch (error) {
    console.error("🚫 Error Creating Author...!", error);
    res.status(500).json({ message: "🚫 Error Creating Author !" });
  }
};

exports.updateAuthorById = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email } = req.body;

    // Build update object with only provided fields
    const updateData = {};
    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;
    if (email !== undefined) updateData.email = email;

    // Check if there's anything to update
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: "No fields to update!" });
    }

    const result = await db
      .update(authorTable)
      .set(updateData)
      .where(eq(authorTable.id, id))
      .returning();

    return res.status(200).json({
      message: "✅ Author has been Updated Successfully...!",
      result: result
    });
  } catch (error) {
    console.error("🚫 Error Updating Author...!");
    return res.status(500).json({ message: "🚫 Error Updating Author...!" });
  }
};

exports.deleteAuthorById = async (req, res) => {
  try {
    const { id } = req.params;
    const books = await db
      .select()
      .from(bookTable)
      .where(eq(bookTable.authorId, id));

    if (books.length > 0) {
      return res
        .status(400)
        .json({
          method: `🚫 You can not delete this Author.Author has  ${books.length} books.You should delete book first...!`,
        });
    }
    const result = await db
      .delete(authorTable)
      .where(eq(authorTable.id, id))
      .returning();
    return res
      .status(200)
      .json({
        message: `✅ Author has been Deleted Successfully...!`,
        result: result,
      });
  } catch (error) {
    console.error("🚫 Error Deleting Author...! ",error)
    return res.status(500).json({message:"🚫 Error Deleting Author...!"})
  }
};
