// controllers\user.controller.js
const user_collection = require("../model/user.model")
const session_collection = require("../model/session.model")
const jwt = require("jsonwebtoken")

exports.signupFunction = async (req,res)=>{
    const {userName,email,password} =req.body
     
    // Find email in database
    const existingUser = await user_collection.findOne({email}) 
    if(existingUser){
        return res.status(400).json({error:"🚫 Email already exists...!"})
    }

    // Create user data into Data Base

    const userCreate =  await user_collection.insertOne({
        name: userName,
        email: email,
        password: password
    })

    return res.status(201).json({status: "✅ Account Created Successfully...!", data: userCreate})
}



// ------------------- login Function
exports.loginFunction = async (req,res)=>{
    const {email,password} = req.body
    
    // Find User by email from database
    const userDataFound = await user_collection.findOne({email})

    if(!userDataFound){
        return res.status(400).json({error: "🚫 Email dose not exists, please signup"})
    }
    

    // Later we will use bcrypt for password
    if(password !== userDataFound.password){
        return res.status(400).json({error:"🚫 Password is invalid"})
    }
   
    // JWT payload 
    const payload = {
        // _id khud bnadega
        _id: userDataFound._id, // userId in user table == JWT _id
        name: userDataFound.name,
        email: userDataFound.email


    }

    // Create JWT TOKEN
    const jwt_Token = jwt.sign(payload,process.env.JWT_SECRET, {expiresIn: "7d"})
    // console.log("✅ 🚀 jwt_Token", jwt_Token);

    // Insert JWT Token into session_collection--------
    await session_collection.insertOne({
        userEmail:  userDataFound.email  ,
        userPassword: userDataFound.password,
        jwtToken: jwt_Token

    })

    // Setting cookie for client wit 7 Days Expiry
    res.cookie("token",jwt_Token,{
        httpOnly:true,
        secure:false,
        sameSite:"lax",
        maxAge: 7 *24 *60 *60 *1000 // 7days
    })
    

    
    return res.status(200).json({status:"✅ Login Successful"})

} 




// ------------------- Home Function

exports.homeFunction = async (req,res) =>{
   // req.jwtPayload = decodedPayload

   const jwtPayload = req.jwtPayload

   // Find the user by jwt user id into Data base
   const userFound = await user_collection.findOne({_id: jwtPayload._id})

   if(!userFound){
     return res.status(400).json({error:"👤 User does not exist. Please Signup...!"})
   }

   return res.status(200).json({status: "✅ Welcome To Website...!",data: userFound})
}


// ---------------- Logout Function
exports.logoutFunction = async (req,res) =>{
    res.clearCookie("token")
    return res.status(200).json({status:"✅Successfully Logout."})
}




// -------------------- Admin Dashboard
exports.adminDashBoardFunction = async (req,res) =>{
    res.end("✅ 👤 Welcome to Admin Dashboard.")
}