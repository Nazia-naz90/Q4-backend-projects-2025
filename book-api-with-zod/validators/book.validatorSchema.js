// validators\book.validatorSchema.js
// ----------------- Get Validated Schema ----------


const { title } = require('process')
const {z} = require('zod')

// ------------ Get Book Validator -------------
// ----------- req.query --------
exports.getBookValidator = z.object({
    search: z.string().optional(),
    bookId: z.uuid().optional(),
    authorId: z.uuid().optional()
})



// ------------ Create Book Validator --------------
// ------------ req.body ----------
exports.createBookValidator = z.object({
    title: z.string({required_error: "®️ Title is required...!"}).min(3,{message:"Title can not be less than three correctors..!"}),
    description: z.string().optional(),
    authorId: z.uuid()
})



// ------------ Update Book Validator --------------
// ------------1️⃣ req.params.id ----------
exports.updateBookValidatorId = z.object({
    id: z.uuid()
})

// -------------2️⃣ req.params.id ----------
// const { title, description, authorId } = req.body
exports.updateBookValidatorBody = z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    authorId: z.uuid().optional()
})


// --------------- Delete Book Validator ----------------
// --------------- req.params.id ----------
exports.deleteBookValidatorId = z.object({
    id: z.uuid()
})