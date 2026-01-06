// db.index.js File
// Connection Strings
// drizzle-orm : send and receive data from DataBase.
// drizzle-kit : send your Table & create UI for your DataBase
const {drizzle} = require("drizzle-orm/node-postgres");


// postgres://postgres:admin313588@<host>:<port>/<db_name>
const db = drizzle("postgres://postgres:admin313588@localhost:5432/myDb");

module.exports = db