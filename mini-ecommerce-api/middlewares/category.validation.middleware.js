// middlewares\category.validation.middleware.js
const {
  getCategoryValidatorSchema,
  createCategoryValidatorSchema,
  updateCategoryValidatorSchemaByID,
  updateCategoryValidatorSchemaByBody,
  deleteCategoryValidatorSchemaByID
} = require("../validators/category.validatorSchema");

// ------------ Get Middleware ------------
exports.getCategoryValidateMiddleware = (req, res, next) => {
  // const { search, id } = req.query;
  // schema.parse(comingData)
  try {
    getCategoryValidatorSchema.parse(req.query);
    next();
  } catch (error) {
    return res
      .status(400)
      .json({ message: "🚫 Validation Failed..!", error: error.issues });
  }
};


//------------ Create Middleware ------------
exports.CreateCategoryValidateMiddleware = (req,res,next) =>{
    //const { name, description } = req.body;
    try {
        createCategoryValidatorSchema.parse(req.body)
        next();
    } catch (error) {
        return res.status(400).json({message:"🚫 Validation Failed..!", errors:error.issues})
    }
}


//------------ Update Middleware ------------
// const { id } = req.params;
// const { name, description } = req.body;
exports.updateCategoryValidateMiddleware = (req,res,next) =>{
    try {
        updateCategoryValidatorSchemaByID.parse(req.params)
        updateCategoryValidatorSchemaByBody.parse(req.body)
        next()

    } catch (error) {
        return res.status(400).json({message:"🚫 Validation Failed..!", errors:error.issues})
    }
}



// --------------- Delete Middleware ---------------
// const { id } = req.params;

exports.deleteCategoryValidateMiddleware = (req,res,next) =>{
    try {
        deleteCategoryValidatorSchemaByID.parse(req.params)
        next()
    } catch (error) {
        return res.status(400)
        .json({message:"🚫 Validation Failed..!", errors:error.issues})
        
    }
}