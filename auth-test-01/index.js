// index.js Authentication System using ExpressJS
const express = require('express');
// ---------------------------------------
const app = express();
const PORT = 8000;
// ----------------------------------
const userDb = {};
const Emails = new Set();
// ---------------- Middleware ------------------
app.use(express.json());

// ---------------- Routes ------------------
// ---------------- Login Route -------------
app.post('/login',(req,res)=>{
   const {token}= req.body
   const tokenCheck = userDb[token]

   if(!tokenCheck){
    return res.status(400).json({status:"Login Failed. Invalid Token. Please SignUp first on /SignUp Account...!"})
   }
   res.status(201).json({status:" Login Successful...!",userData: tokenCheck})

})

// ---------------- SignUp Route -------------
app.post('/signup',(req,res)=>{
     const {userName,email,password} = req.body;

     if(Emails.has(email)){
         return res.status(400).json({status:"Email already exists.Please use different email to signUp...!"})
     }
// Create a Token for User
    const token = `${Date.now()}`
// Store email in Emails Array
    userDb[token]= {userName,email,password}
    Emails.add(email);

    res.status(201).json({status: "Signup Successful",token:token})
})
// ----------------------------------
app.listen(PORT,(req,res)=>{
    console.log("✅ Server is running Up on PORT: 8000:");
    
})