const {signupSchema , loginSchema} = require('../validators/users.validationSchema')

// ----------- SignUp Validation MiddleWare
exports.signupValidationMiddleware = (req,res,next) =>{
    
    try {
        signupSchema.parse(req.body)
        next()
    } catch (error) {
        return res.status(400).json({message:"🚫 Invalid Email Or Password.",error:error})
    }

}
// ----------- Login Validation MiddleWare
exports.loginValidationMiddleware = (req,res,next) =>{
    
    try {
        loginSchema.parse(req.body)
        next()
    } catch (error) {
        return res.status(400).json({message:"🚫 Invalid Email Or Password.",error:error})
    }

}