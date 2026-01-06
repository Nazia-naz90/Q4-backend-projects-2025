// middlewares\sessionCheck.middleWare.js
const { eq } = require("drizzle-orm");
const db = require("../db/connection");
const { userSessions, userTable } = require("../model/user.model");


// ---------------------- Session Check Middleware
exports.sessionCheckMiddleWare = async (req, res, next) => {
  try {
    console.log("Cookies: ", req.cookies);
    const sessionId = req.cookies.sessionId; // ✅
    // sessionId check validation

    if (!sessionId) {
      req.user = null; // User Data ❌ Not available
      return next();
    }

    // Make a new table to show userTable , userSession with complete DATA
    const [data] = await db
      .select()
      .from(userSessions)
      .where(eq(userSessions.id, sessionId))
      .leftJoin(userTable, eq(userTable.id, userSessions.userId));

    if (!data) {
      res.clearCookie("sessionId");
      return res.status(401).json({ error: "❌ Invalid sessionId in cookie." });
    }

    // Checking sessionId is Active or not
    if (!data.user_session.isActive) {
      res.clearCookie("sessionId");
      return res
        .status(401)
        .json({ error: "Session Expired, Please login again." });
    }

    // Session ID Expiration Checking
    if (new Date() > new Date(data.user_session.expireAt)) {
      res.clearCookie("sessionId");
      return res
        .status(401)
        .json({ error: "❌ Session Expired, Please login again...!" });
    }

    req.user = data; // User Data ✅ available
    next();

  } catch (error) {
    res.status(500).json({ error: "🚫 Internal Server Error...!" });
  }
};
