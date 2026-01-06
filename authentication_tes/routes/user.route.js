// routes\user.route.js

const express = require("express")
const {signupFunction,loginFunction,homeFunction} = require("../controllers/user.controller")
const {sessionCheckMiddleWare} = require("../middlewares/sessionCheck.middleWare")

const router = express.Router()

// ---------------------- Signup
// http://localhost:3000/user/signup
router.post("/signup", signupFunction)
// ---------------------- Login
// http://localhost:3000/user/login
router.post("/login", loginFunction)
// ---------------------- Home
// http://localhost:3000/user/home
router.get("/home", sessionCheckMiddleWare ,homeFunction)


module.exports = router