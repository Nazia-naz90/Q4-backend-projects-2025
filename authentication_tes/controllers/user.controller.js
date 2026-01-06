// controllers\user.controller.js
const db = require("../db/connection")
const {eq} = require("drizzle-orm")
const {userTable , userSessions} = require("../model/user.model")
const {randomBytes, createHmac } = require('node:crypto');
const { error } = require("node:console");
// const { error } = require("node:console");

// ---------------------- Signup Function
exports.signupFunction = async (req, res)=>{
    const {username, email, password} = req.body

    // find email in DB
    const [existingUser] = await db.select().from(userTable).where(eq(userTable.email, email))

    // user check validation
    if(existingUser){
        return res.status(400).json({error: `user with email ${email} already exist`})
    }

    // create a salt (random text)
    const salt = randomBytes(256).toString('hex')
    console.log("✅ Salt: ", salt);
    
    // convert into algorithm
    const hashedPassword = createHmac('sha256', salt).update(password).digest('hex');
    console.log("✅ hashedPassword: ", hashedPassword);

    // save into DB
    const result = await db.insert(userTable).values({
        username: username,
        email: email,
        salt: salt,
        password: hashedPassword
    }).returning({id: userTable.id})

    return res.status(201).json({status: "Account Created", data: result})
}





// ---------------------- Login Function
exports.loginFunction = async (req,res)=>{
    const {email,password} = req.body

    const [existingUser] = await db.select().from(userTable).where(eq(userTable.email, email))
    // user check validation
    if(!existingUser){
        return res.status(400).json({error:`User does not exist with this email: ${email}`})
    }
    // password = naz1234
   // Use Salt from DB
    const dBsalt = existingUser.salt

    // convert into algorithm
    const newHashedPassword = createHmac('sha256',dBsalt ).update(password).digest('hex');
    
    if(newHashedPassword !== existingUser.password){
        return res.status(400).json({error:`🚫 Invalid Password...!`})
    }

    // Create Session
    const [session] = await db.insert(userSessions).values({
        userId: existingUser.id
    }).returning({id: userSessions.id})

    return res.status(200).json({status:"✅ Welcome to website...!", data: session})
}





// ---------------------- Home Function
exports.homeFunction = async (req,res) => {
    // Is user Data have in req.user
   const userData = req.user

   if(!userData){
      return res.status(401).json({error:"🚫You are not logged in."})
   }

    // is sessionId available ✅

    // All information from userTable (Combine Data )
    return res.status(200).json({status:"✅ Here is your Data...!",data: userData })
}