// model\session.model.js
const {Schema, model} = require("mongoose")

const sessionSchema = new Schema({
     userEmail:{
        type: String,
        required:true
     },
     userPassword:{
        type: String,
        required:true
     },
     jwtToken:{
        type: String,
        required:true
     }
},{timeStamp:true}
)

// Collection Tale
const session_collection = model("session_collection" , sessionSchema )

module.exports = session_collection