const {z} = require('zod');

// ------------------------ SignUp Schema ----------
exports.signupSchema = z.object({
    username : z.string().min(1,"User name is required."),
    email : z.email("Invalid email format."),
    password : z.string().min(6 , "Password must be at least 6 characters.!")
})
// ------------------------ Login Schema ----------
exports.loginSchema = z.object({
    email : z.email("Invalid email format."),
    password : z.string().min(6 , "Password must be at least 6 characters.!")
})

