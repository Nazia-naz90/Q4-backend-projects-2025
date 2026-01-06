// middlewares\rollCheck.middleWare.js

const { error } = require("console")

exports.checkRollMiddleWare = (allowedRoll) =>{
    return (req,res,next)=>{
        if(req.user == null){
            return res.status(401).json({error:"🚫 Unauthorized: Please Login First"})
        }

        if(!allowedRoll.includes(req.user.roll)){
            return res.status(403).json({error:"🚫 Access Denied: You do not have permission."})
        }

        next()
    }
}