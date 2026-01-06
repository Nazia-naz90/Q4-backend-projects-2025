// index.js
const express = require('express');
const userRouter = require("./routes/user.route")
const cookieParser = require('cookie-parser')
const helmet = require("helmet")
const cors = require('cors') // CORS


const app = express();
const PORT = 3000;


app.use(express.json())
app.use(cookieParser())

app.use(cors({
    origin: "http://localhost:3001", // Explicitly allow the frontend origin
    credentials: true, // Allow the cookies to be sent
}))     





app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
}));

// Serve static files from the 'view' directory
app.use(express.static('view'));


app.use("/user", userRouter)

app.listen(PORT, () => {console.log(`Server is running on http://localhost:${PORT}`)})