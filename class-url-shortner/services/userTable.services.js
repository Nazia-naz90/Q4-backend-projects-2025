// services\userTable.services.js
const { eq } = require("drizzle-orm");
const db = require("../db/connection");
const { userTable } = require("../models/user.model");

// ---------------- Find User By Email
exports.findUserByEmail = async (clientEmail) => {
  const [result] = await db
    .select()
    .from(userTable)
    .where(eq(userTable.email, clientEmail
    ))

  return result;
};

// -------------------- Create User into DataBase
exports.createUserIntoDataBase = async (clientUserName,clientEmail,hashPassword) => {
  // const {userName,email,password} = req.body
  const [result] = await db.insert(userTable).values({
    userName: clientUserName,
    email: clientEmail,
    password: hashPassword,
  }).returning()
  return result;
};
