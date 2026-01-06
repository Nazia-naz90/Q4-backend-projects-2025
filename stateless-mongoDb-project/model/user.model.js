const {Schema, model} = require('mongoose')

const userSchema = new Schema({
    // _id " mongodb khud hi id bnadeta hay."
    name: {
        type: String,
        required: true
    },
     email: {
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String  ,
        required: true ,

    },
    roll:{
        type:String,
        required:true,
        default: "user"
    }
},{
    timestamps : true, // jub deta create hoga toh us waqt yeh time bhi show hoga

}
)

// Collection Table
const user_collection = model("user_collection" , userSchema )

module.exports = user_collection 