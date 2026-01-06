// validators\author.validatorSchema.js
const {z, optional} = require('zod')

// ---------------- Get Validator Schema ---------------
// ------------- req.query ----------------
exports.getAuthorValidatorSchema = z.object({
    search: z.string().optional(),
    id:     z.uuid().optional()
})



// ---------------- Post/Create Validator Schema ---------------
// ------------- req.body ----------------
exports.createAuthorValidatorSchema = z.object({
    firstName: z.string({required_error:"®️ First Name is required...!"}).min(3,{message:"🚫 First Name can not be less than 3 characters ."}),
    lastName: z.string().optional(), 
    email: z.email().optional()
})


// --------------------- Update Validator Schema--------------
// --------------------- 1️⃣ req.params -------------------
exports.updateAuthorValidatorSchemaById = z.object({
    id: z.uuid({message:"🚫 Invalid Author Id Formate...!"})
})



// --------------------- 2️⃣ req.body -------------------
exports.updateAuthorValidatorSchemaByBody = z.object({
    firstName: z.string().min(3,{message:"🚫 First Name can not be less than three characters...!"}).optional(), 
    lastName: z.string().optional(), 
    email: z.email().optional()
})


// ------------------------ Delete Validator Schema -----------------------
exports.deleteAuthorValidatorSchemaById = z.object({
    id: z.uuid({message:"🚫 Invalid Author ID"})
})