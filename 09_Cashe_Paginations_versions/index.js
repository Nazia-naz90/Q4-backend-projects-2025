const express = require('express');
const app = express()
const PORT = 8000

const products = [
    "product1","product2","product3","product4","product5","product6","product7","product8","product9","product10"
]

// --------------------------------- Get Data ----------------------------

app.get('/', async (req,res)=>{
    const page =parseInt(req.query.page);
    const limit =parseInt(req.query.limit);
        
    const start = (page - 1) * limit
    const end   = start + limit

    const result = products.slice(start,end)
    res.json({
        products : result
    })
        
})

app.listen(PORT)
