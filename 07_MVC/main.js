// Name Exports Method
// First method for exports modules
// exports.myName = "Nazia Naz"; 
// exports.friend1_name = "Arafat";

// myName = "Nazia Naz";
// friend1_name = "Ali";

// module.exports = {myName,friend1_name}

// Second Default Exports Method
// There can be only one default export in one module.
// default export do not have any name

module.exports = function greeting(myName,friend1_name){
    return `${myName} is greeting ${friend1_name}`
}