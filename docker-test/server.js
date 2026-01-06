// server.js
const express = require('express')
const app = express()
const PORT = 8000

app.get('/test', (req,res)=>{
    res.end(" Welcome! I am Nazia API...!")
})



app.listen(PORT,()=>{
    console.log(`✅ Server is Up & Running on the ${PORT}`);
    
})