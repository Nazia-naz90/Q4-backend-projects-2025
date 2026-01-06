// middlewares\author.validation.middleware.js
const {
  getAuthorValidatorSchema,
  createAuthorValidatorSchema,
  updateAuthorValidatorSchemaById,
  updateAuthorValidatorSchemaByBody,
  deleteAuthorValidatorSchemaById
} = require("../validators/author.validatorSchema");

//------------- Get MiddleWare -------------
exports.getAuthorValidateMiddleWare = (req, res, next) => {
  // const { search, id } = req.query;
  // schema.parse(comingData)
  try {
    getAuthorValidatorSchema.parse(req.query);
    next();
  } catch (error) {
    return res
      .status(400)
      .json({ message: "🚫 Validation Failed...!", errors: error.issues });
  }
};

// ---------------- Create Middleware -----------
exports.createAuthorValidateMiddleWare = (req, res, next) => {
  // const { firstName, lastName, email } = req.body;
  try {
    createAuthorValidatorSchema.parse(req.body);
    next();
  } catch (error) {
    return res
      .status(400)
      .json({ message: "🚫 Validation Failed..!", errors: error.issues });
  }
};



// ------------------------- Update Middleware -----------------------------
exports.updateAuthorValidateMiddleWare = (req,res,next) => {
    //const { id } = req.params;
    // const { firstName, lastName, email } = req.body;
    try {
        updateAuthorValidatorSchemaById.parse(req.params)
        updateAuthorValidatorSchemaByBody.parse(req.body)
        next()
    } catch (error) {
        return res.status(400).json({
            message:"🚫 Validation Failed...!",
            errors: error.issues
        })
    }
}




// ----------------------------- Delete Middleware --------------------
exports.deleteAuthorValidateMiddleWare = (req,res,next)=>{
    try {
        deleteAuthorValidatorSchemaById.parse(req.params)
        next()
    } catch (error) {
        return res.status(400).json({message:"🚫 Validation Failed...!",errors:error.issues})
    }
}