// routes\user.route.js
const express = require("express");
const {
  signupFunction,
  loginFunction,
  homeFunction,
  logoutFunction,
  adminDashboardFunction
} = require("../controllers/user.controller");
const {
  sessionCheckMiddleWare,
} = require("../middlewares/sessionCheck.middleWare");
const {
  signupValidationMiddleware,
  loginValidationMiddleware,
} = require("../middlewares/user.validator.middleware");
const {rateLimitMiddleWare} = require("../middlewares/rateLimit.middleware")
const {checkRollMiddleWare} = require("../middlewares/rollCheck.middleWare")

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

// ------------------ Admin - Dashboard
router.get("/admin-dashboard", sessionCheckMiddleWare, checkRollMiddleWare(["admin"]) ,adminDashboardFunction)

module.exports = router;
