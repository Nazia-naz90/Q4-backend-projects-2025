const { eq } = require("drizzle-orm");
const  db  = require("../db/connection");
const { userSessions,userTable } = require("../model/user.model");

// ---------------------- Session Check Middleware
exports.sessionCheckMiddleWare = async (req, res, next) => {
  const sessionId  = req.headers["session-id"];
  // sessionId check validation
  // does user has session-id
  if (!sessionId) {
    req.user = null // User Data ❌ Not available
    return next();
  }
  // First get the session-id from Database
  const [session] = await db.select().from(userSessions).where(eq(userSessions.id, sessionId));
    // if session-id is invalid
    if(!session){
        return res.status(401).json({error:"🚫 Invalid Session...!"})
    }

 // Make a new table to show userTable , userSession with complete DATA
   const [data] = await db.select().from(userSessions).where(eq(userSessions.id, sessionId)).leftJoin(userTable,eq(userTable.id, userSessions.userId))
    
    req.user = data // User Data ✅ available 
    next()
};
