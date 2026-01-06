// routes\url.routes.js
const express = require("express")
const {sessionCheckMiddleWare} = require("../middlewares/sessionCheck.middleware")
const {shortUrlFunction} = require("../controllers/url.controller")

const router = express.Router()

// --------------- Long URL
router.post("/", sessionCheckMiddleWare , shortUrlFunction )



module.exports = router