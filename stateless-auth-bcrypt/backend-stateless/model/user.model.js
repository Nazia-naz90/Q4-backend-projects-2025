// model\user.model.js
const {pgTable, uuid, varchar, text ,pgEnum} = require("drizzle-orm/pg-core")
  
const userRoleEnum = pgEnum("user-role",["user" , "admin"])
 
exports.userRoleEnum = userRoleEnum

exports.userTable = pgTable("users", {
    id: uuid().primaryKey().defaultRandom(),
    username: varchar({length: 255}).notNull(),
    email: varchar({length: 255}).notNull().unique(),
    password: text().notNull(),

    roll: userRoleEnum().notNull().default("user")
})

