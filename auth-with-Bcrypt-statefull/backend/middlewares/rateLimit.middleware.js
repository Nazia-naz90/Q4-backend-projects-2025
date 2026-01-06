const rateLimit = require("express-rate-limit")

exports.rateLimitMiddleWare = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     limit: 15, // Limit each 
     message: {error:"Too many login attempts.Please try again after 15 minutes."},
     standardHeaders : true,
     legacyHeaders: false,
})