// routes\user.routes.js
const express = require('express')
const {signupFunction,loginFunction} = require('../controllers/user.controller')


const router = express.Router()

// -------------- Signup Route
router.post('/signup',signupFunction)

// -------------- Login Route
router.post('/login',loginFunction)

module.exports = router