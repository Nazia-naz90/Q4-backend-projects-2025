// validators\product.validatorSchema.js
const {z,optional} = require("zod");

// --------- Get All Products Validator Schema ----
exports.getAllProductsValidatorSchema = z.object({
    search: z.string().optional(), 
    productId: z.uuid({message: "🚫 Invalid Product ID"}), 
    categoryId: z.uuid().optional()
})


// --------- Create Products Validator Schema ----
exports.createProductsValidatorSchema = z.object({
    name: z.string({required_error: "Name is required"}).min(3, "Name should be at least 3 characters long"),
    description: z.string(), 
    categoryId: z.uuid()
})



// --------- Update Products Validator Schema By ID ----
// ------------- 1️⃣ req.params ----------------------
exports.updateProductsValidatorSchemaByID = z.object({
    id: z.uuid().optional()
})

// --------- Update Products Validator Schema By Body ----
// ------------- 2️⃣ req.body ----------------------
exports.updateProductsValidatorSchemaByBody = z.object({
    name: z.string().optional(), 
    description: z.string().optional(),
    categoryId: z.uuid({message:"🚫 Invalid Category ID"}).optional()
})

// --------- Delete Products Validator Schema By ID ----
exports.deleteProductsValidatorSchemaByID = z.object({
    id: z.uuid({message: "🚫 Invalid Product ID"})
})