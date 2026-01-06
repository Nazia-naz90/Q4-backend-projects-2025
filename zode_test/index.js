const {z, email} = require('zod')

// Interface
// Data Types
// Value Validation

// 1️⃣ SCHEMA -->2️⃣ PARSE --> 3️⃣<YOUR OBJECT>

// ----------- VALIDATION SCHEMA ----------
const nameSchema = z.object({
    name : z.string().min(8,{message:"🚫 This is STRING DATA TYPE , Min # 8 Characters are required!.... "}),
    age  : z.int(),
    email : z.email({message: "❌📧 Invalid Email Address...! Please Enter Valid Email Address...! "})

})
// ----------------- MAIN OBJECT --------------
const myNameObject ={
    name : "Nazia Naz Shoukat",
    age  : 21,
    email : "nazia@gmail.com"
}
// -------------------- VALIDATION ---------------
const result = nameSchema.parse(myNameObject)
console.log(`✅ Welcome Nazia Naz ! You have successfully submit your registration form.😊`,result);
