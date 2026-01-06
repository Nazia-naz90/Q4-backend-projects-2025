// routes\user.route.js
const express = require("express");
const {
  signupFunction,
  loginFunction,
  homeFunction,
  logoutFunction,
} = require("../controllers/user.controller");
const {
  sessionCheckMiddleWare,
} = require("../middlewares/sessionCheck.middleWare");
const {
  signupValidationMiddleware,
  loginValidationMiddleware,
} = require("../middlewares/user.validator.middleware");
const {rateLimitMiddleWare} = require("../middlewares/rateLimit.middleware")

const router = express.Router();

// ---------------------- Signup
// http://localhost:3000/user/signup
router.post("/signup", signupValidationMiddleware, signupFunction);

// ---------------------- Login
// http://localhost:3000/user/login
router.post("/login", rateLimitMiddleWare , loginValidationMiddleware ,loginFunction);

// ---------------------- Home
// http://localhost:3000/user/home
router.get("/home", sessionCheckMiddleWare, homeFunction);

// ------------------ Logout
router.post("/logout", logoutFunction);

module.exports = router;
