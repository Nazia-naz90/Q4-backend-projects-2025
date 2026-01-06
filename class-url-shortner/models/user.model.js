// models\user.model.js
const { pgTable, uuid, varchar, text } = require("drizzle-orm/pg-core");


exports.userTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  
  userName: varchar({ length: 255 }).notNull(),
  
  email: varchar({ length: 255 }).notNull().unique(),

  password: text().notNull()
});