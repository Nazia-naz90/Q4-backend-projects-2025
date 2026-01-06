// Main File
const db = require('./db');
const {userTable} = require('./drizzle/schema');

async function getAllUsers(){
    const user = await db.select().from(userTable)
    console.log("🙋‍♀️",user);
    
    
}

async function createUser(){
    await db.insert(userTable).values({
        id:3,
        name:"Sheeza Shoukat",
        email: "sheeza321@gamil.com"
    })
    getAllUsers()
}

createUser()