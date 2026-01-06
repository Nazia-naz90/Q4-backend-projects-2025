// middlewares\sessionCheck.middleWare.js
const { eq } = require("drizzle-orm");
const db = require("../db/connection");
const { userTable } = require("../model/user.model");
const jwt = require('jsonwebtoken');


// ---------------------- Session Check Middleware
exports.sessionCheckMiddleWare = async (req, res, next) => {
  try {
    
    const token = req.cookies.token; // ✅
    // token check validation

    if (!token) {
      req.user = null; // User Data ❌ Not available
      return next();
    }

   // Verify JWT Token
    const decodedToken = jwt.verify( token , process.env.JWT_SECRET)
     
     

  // User find into Database with the help of jwt userId
    const [user] = await db.select().from(userTable).where(eq(userTable.id , decodedToken.userId ))


   if(!user){
      res.clearCookie("token")
      res.status(401).json({ error: "🚫 User Invalid...!" });
   }

    req.user = user; // User Data ✅ available
    next();

  } catch (error) {
    res.status(500).json({ error: "🚫 Internal Server Error...!" });
  }
};
