// utils\jwt.js
require("dotenv/config")
const jwt = require('jsonwebtoken');



exports.createJwtToken = (payload)=>{
    const result = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '7d'});
    return result
}