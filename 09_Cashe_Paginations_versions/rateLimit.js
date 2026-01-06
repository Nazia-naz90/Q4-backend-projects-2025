const express   = require('express');
const rateLimit = require('express-rate-limit')
const app = express();
const PORT = 8000

const limiter = rateLimit({
	windowMs : 60 * 1000, // 1 minute
    limit : 3 ,           // each client only 3 request allow
    message : "To many requests. Please try again later"

}) 

app.get('/api',limiter,(req,res)=>{
    res.json({message:"You are within rate limit."})
})

app.listen(PORT,()=>{
    console.log("✅ Start and Ruining Port 8000...");
    
})