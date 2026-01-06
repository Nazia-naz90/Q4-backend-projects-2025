// validators\category.validatorSchema.js
const { z, optional } = require("zod");

// ---------- Get Category Validator Schema -----

exports.getCategoryValidatorSchema = z.object({
  // const { search, id } = req.query;
  search: z.string().optional(),
  id: z.uuid().optional(),
});

// ---------- Create Category Validator Schema -----
exports.createCategoryValidatorSchema = z.object({
  // const { name, description } = req.body;
  name: z
    .string()
    .min(3, { required_error: "Name should be at least 3 characters long" }),
  description: z
    .string()
    .min(10, {
      required_error: "Description should be at least 10 characters long",
    })
    .optional(),
});


// ---------- Update Category Validator Schema By ID -----
// ---------- 1️⃣ req.params ------------------------------
exports.updateCategoryValidatorSchemaByID = z.object({
    id: z.uuid({ message: "🚫 Invalid ID format." })
})

// ---------- Update Category Validator Schema By Body -----
// ---------- 2️⃣ req.body ------------------------------
exports.updateCategoryValidatorSchemaByBody = z.object({
    name: z.string().min(3, {required_error:"Name should be at least 3 characters long"}).optional(), 
    description: z.string().optional()
})

// ---------- Delete Category Validator Schema By ID -----
// ---------- req.params -------
exports.deleteCategoryValidatorSchemaByID = z.object({
    id: z.uuid({message:"🚫 Invalid ID format."})

})