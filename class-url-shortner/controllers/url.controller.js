// controllers\url.controller.js
const { nanoid } = require("nanoid");
const { findUserByEmail } = require("../services/userTable.services");
const { createUrlData } = require("../services/urlTable.services");
const db = require("../db/connection")
const {urlTable} = require("../models/url.model")
const { eq } = require("drizzle-orm");


// ------------------- Short Url Function
exports.shortUrlFunction = async (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl) {
    return res.status(400).json({ error: "🚫 Url is required...!" });
  }
  // generating short id of 8 characters
  const shortID = nanoid(8);

  // Getting Email from JWT
  const email = req.jwtpayload.userEmail;
  // Getting user from database with the help of JWT Email
  const user = await findUserByEmail(email);

  // Inserting Url into URL DataBase
  const urlData = await createUrlData(longUrl, shortID, user.id);

  return res
    .status(201)
    .json({
      status: "✅ Success...!",
      message: "✅ Short Url Created",
      data: urlData,
      shortUrl: `http://localhost:9000/${shortID}`
    });
};



// --------------- Re-direct Function
exports.redirectFunction = async (req,res) =>{
  const shortId = req.params.shortId
  const [entry] = await db.select().from(urlTable).where(eq(urlTable.shortID, shortId))

  if(!entry){
    return res.status(400).json({error:"🚫 URL is invalid...!"})
  }
  else{
    return res.redirect(entry.longUrl)
  }
  
}