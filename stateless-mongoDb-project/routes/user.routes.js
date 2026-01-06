const express = require('express')
const router = express.Router()
const {signupFunction,loginFunction,homeFunction,logoutFunction,
adminDashBoardFunction} = require('../controllers/user.controller')
const {sessionCheckMiddleware} = require("../middlewares/sessionCheck.middleware")
const {checkRollMiddleWare} = require("../middlewares/rollCheck.middleware")


// ---------------- SignUp Function
router.post('/signup',signupFunction)

// ---------------- Login Function
router.post('/login',loginFunction)

// ---------------- Home Function
router.get('/home',sessionCheckMiddleware,homeFunction)

// ---------------- Logout Function
router.get('/logout',logoutFunction)

// ---------------- Admin Dashboard Function
router.get('/admin_dashboard',sessionCheckMiddleware,checkRollMiddleWare(["admin"]),adminDashBoardFunction)

module.exports = router