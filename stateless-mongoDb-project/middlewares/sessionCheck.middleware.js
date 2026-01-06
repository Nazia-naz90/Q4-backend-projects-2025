// middlewares\sessionCheck.middleware.js
const jwt = require("jsonwebtoken")

exports.sessionCheckMiddleware = (req,res,next) =>{
    // Get token cookie from client cookie table
    const token = req.cookies.token
     
    if(!token){
      return res.status(401).json({error:"There is no token, Please login again"})
    }
    // Verify token from JWT to get data/payload
    const decodedPayload = jwt.verify(token,process.env.JWT_SECRET)

    if(!decodedPayload){
        return res.status(400).json({error:"🚫 Something wrong with session...!"})
    }

    req.jwtPayload = decodedPayload

    next()
}