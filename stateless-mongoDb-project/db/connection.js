// db\connection.js
const mongoose = require('mongoose');



exports.connectMongoDB = async (connectionURL) =>{
    const connection = await mongoose.connect(connectionURL)
    return connection
    }
    
 