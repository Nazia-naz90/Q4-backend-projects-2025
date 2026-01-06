const express = require('express');
const { version } = require('os');
const app = express();
const PORT = 8000;

// ------------------- get -----------------
app.get('/v1/products',(req,res)=>{
    res.json({
        version: 1,
        products : ["product1","product2","product3"]
    })
})
app.get('/v2/products',(req,res)=>{
    res.json({
        version: 2,
        products : [
            {id:1,name:"product1",price:1000},
            {id:2,name:"product2",price:500},
            {id:3,name:"product3",price:600}
            
        ]
    })
})

app.listen(PORT,()=>{console.log("✅ Server is start and running....")}) 