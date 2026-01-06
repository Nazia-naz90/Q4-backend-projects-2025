// server.js
const express = require('express')
const app = express()
const userRoute = require('./routes/user.routes')
const urlRoute = require('./routes/url.routes')
const {redirectFunction} = require('./controllers/url.controller')
const cookieParser = require("cookie-parser")
const PORT = 8000

// ------------------------ Middleware
app.use(express.json())
app.use(cookieParser())

// ----------- ROUTES
app.use('/user',userRoute)
app.use('/url',urlRoute)


// ----------- API
app.get('/:shortId', redirectFunction)

app.listen(PORT,()=>{console.log(`✅ Your server is up and running on PORT ${PORT}`);
})