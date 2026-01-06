require("dotenv/config")

const express = require('express')
const app = express()
const PORT = 8000
const userRoute = require("./routes/user.routes")
const {connectMongoDB} = require("./db/connection")
const cookieParser = require('cookie-parser')

// Build a connection to database
connectMongoDB(process.env.MONGODB_URL).then(()=>{
    console.log("✅ MongoDb Connected");
    
})

app.use(express.json())
app.use(cookieParser())
app.use("/user", userRoute)


app.listen(PORT,()=>{console.log("✅ Server is up and running on PORT 8000.");
})