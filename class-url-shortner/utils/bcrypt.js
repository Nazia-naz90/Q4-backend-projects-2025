// utils\bcrypt.js
const bcrypt = require('bcrypt');

// -------------- Create Password Hash
exports.createPasswordHashing = async (client_password) =>{
   const result = await bcrypt.hash(client_password, 10 )

   return result
}


// -------------- Compare Client Password with Hash Password
exports.compareBcryptPassword = async (client_password,hashPassword) =>{
  const result = bcrypt.compare(client_password,hashPassword) 
  return result
};

