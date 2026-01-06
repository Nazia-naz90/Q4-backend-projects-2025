// services\urlTable.services.js
const db = require("../db/connection")
const {urlTable} = require("../models/url.model")

exports.createUrlData = async (longUrl,shortID,userId) =>{
    const [result] = await db.insert(urlTable).values({
        longUrl: longUrl,
        shortID: shortID,
        userId:  userId  
    }).returning()
    return result
    
}
