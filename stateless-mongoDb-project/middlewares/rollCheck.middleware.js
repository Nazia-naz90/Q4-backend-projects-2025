const {user_collection} = require("../model/user.model")

exports.checkRollMiddleWare = (allowedRoll) =>{
    return async (req,res,next)=>{
        // req.jwtPayload = decodedPayload
       const jwtPayload = req.jwtPayload

       // Find the user by jwt user id into Data base
       const userFound = await user_collection.findOne({_id: jwtPayload._id})

       if(!userFound){
          return res.status(400).json({error:"🚫 💆‍♀️ User Do not exist. Please Signup"})
       }

       if(allowedRoll.includes("user",userFound.roll)){
          return res.status(400).json({error:"🚫 Access Denied, You do not have permission. (Admin Only!)"})
       }
       next()
}
}