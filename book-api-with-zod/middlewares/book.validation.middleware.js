// middlewares\book.validation.middleware.js
const {
  getBookValidator,
  createBookValidator,
  updateBookValidatorId,
  updateBookValidatorBody,
  deleteBookValidatorId
} = require("../validators/book.validatorSchema");

exports.getBookValidateMiddleWare = (req, res, next) => {
  // schema.parse(object/clientData)
  try {
    getBookValidator.parse(req.query);
    next();
  } catch (error) {
    res
      .status(400)
      .json({ message: "❌ Validation Failed...!", errors: error.issues });
  }
};

exports.createBookValidateMiddleWare = (req, res, next) => {
  // schema.parse(object/clientData)
  try {
    createBookValidator.parse(req.body);
    next();
  } catch (error) {
    res
      .status(400)
      .json({ message: "❌ Validation Failed...!", errors: error.issues });
  }
};

exports.updateBookValidateMiddleWare = (req, res, next) => {
  try {
    //const updateId = req.params.id
    // const { title, description, authorId } = req.body
    updateBookValidatorId.parse(req.params);
    updateBookValidatorBody.parse(req.body);
    next();
  } catch (error) {
    res
      .status(400).json({ 
        message: " 🚫 Validation Failed...!", 
        errors: error.issues });
  }
};




exports.deleteBookValidateMiddleWare = (req,res,next) => {
  //const deleteID = req.params.id
  try {
    deleteBookValidatorId.parse(req.params)
    next()
  } catch (error) {
    res.status(404).json({message:"🚫 Validation Failed...!",errors:error.issues})
  }
}