const express = require('express');
const app = express();
const NodeCache = require( "node-cache" );
const myCache = new NodeCache({stdTTL: 100}); // Cache with 
// 1.5 minutes

// -------------- Products Data --------------
const products = [
    {
        id: 1,
        name:"Laptop",
        price: 90000,
        category: "Electronics",

    },
    {
        id: 2,
        name:"Smartphone",
        price: 60000,
        category: "Electronics",
    },
    {
        id: 3,
        name:"LCD TV",
        price: 40000,
        category: "Electronics",
    },
    {
        id: 4,
        name:"Tablet Phone",
        price: 50000,
        category: "Electronics",
    },
    {
        id: 5,
        name:"Headphones",
        price: 2000,
        category: "Electronics",
    },
    {
        id: 6,
        name:"Smartwatch",
        price: 15000,
        category: "Electronics",
    },
    {
        id: 7,
        name:"Camera",
        price: 30000,
        category: "Electronics",
    },
    {
        id: 8,
        name:"Printer",
        price: 10000,
        category: "Electronics",
    }
] 

app.get('/', (req,res) => {
    const cacheData = myCache.get("products")

    if(cacheData){
        return res.json({source: "cache", data: cacheData})
    }
    else{
        myCache.set("products", products)
        return res.json({source: "Direct Server", data: products})
    }
})

app.listen(8000,() => {
    console.log("✅ Server is running on port 8000")
})