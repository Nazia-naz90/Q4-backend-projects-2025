const jwt = require("jsonwebtoken")

exports.sessionCheckMiddleWare = (req, res, next) => {
    try {
        const token = req.cookies?.token
        console.log("🚀 ~ token:", token)
        
        if(!token){
            return res.status(401).json({error: "Please Login First"})
        }

        // Verify token with JWT_SECRET
        const userPayload = jwt.verify(token, process.env.JWT_SECRET)
        req.jwtpayload = userPayload
        next()
        
    } catch (error) {
        console.error("JWT Verification Error:", error.message)
        
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({error: "Invalid token. Please login again"})
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({error: "Session expired. Please login again"})
        }
        
        return res.status(500).json({error: "Authentication failed"})
    }
}




// // middlewares\sessionCheck.middleware.js
// const jwt = require("jsonwebtoken")


// exports.sessionCheckMiddleWare = (req, res, next) =>{
//     const token = req.cookies?.token
//     console.log("🚀 ~ token:", token)
//     if(!token){
//         return res.status(401).json({error: "Please Login First"})
//     }

//     const userPayload = jwt.verify(token, process.env.JWT_SECRET)

//     req.jwtpayload = userPayload

//     next()
// }