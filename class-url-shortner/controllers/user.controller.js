// controllers\user.controller.js
const { createPasswordHashing,compareBcryptPassword } = require("../utils/bcrypt");
const {createJwtToken} = require("../utils/jwt");
const {
  createUserIntoDataBase,
  findUserByEmail,
} = require("../services/userTable.services");



// ---------------- Signup Function
exports.signupFunction = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    // Find user into database
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      res
        .status(400)
        .json({ error: "🚫 Account Already Exists this email, You can Login Now." });
    }

    // Password Hashing
    const hashPassword = await createPasswordHashing(password);

    // Create user data from database
    const userCreated = await createUserIntoDataBase(
      userName,
      email,
      hashPassword
    );

    return res
      .status(201)
      .json({
        status: "✅ Success.",
        message: "✅ Account has been created...!",
        data: userCreated,
      });
  } catch (error) {
      return res.status(500).json({error:"🚫 Internal Server Error...!"})
  }
};




// ------------------------Login Function
exports.loginFunction = async (req,res) =>{
    try {
        const {email, password } = req.body;
       // Find user into database.
        const user =  await findUserByEmail(email)
        if(!user){
            return res.status(400).json({error:"🚫 Invalid Email...!"})
        }
        // Compare Password with Bcript
      const isMatchPassword = await compareBcryptPassword(password, user.password)

      if(!isMatchPassword){
        return res.status(400).json({error:"🚫 Invalid Password...!"})
      }
      // Create JWT Payload
      const payload = {
        userId : user.id,
        userEmail : user.email,

      }
      // Create JWT Token
      const token = createJwtToken(payload)

      // Setting Cookie for 7 Days
      res.cookie("token",token,{
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 *24 *60 *60 *1000
      })

      return res.status(200).json({status:"Success",message:"Login has been Successfully" , token:token})

    } catch (error) {
        return res.status(500).json({error:"🚫 Internal Server Error...!",message:error})
    }
}