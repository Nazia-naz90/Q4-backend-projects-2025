// middlewares\product.validation.middleware.js
const {
  getAllProductsValidatorSchema,
  createProductsValidatorSchema,
  updateProductsValidatorSchemaByID,
  updateProductsValidatorSchemaByBody,
  deleteProductsValidatorSchemaByID
} = require("../validators/product.validatorSchema");

// --------- Get All Products Validation Middleware ----
exports.getAllProductsValidateMiddleWare = (req, res, next) => {
 
  try {
    getAllProductsValidatorSchema.parse(req.query);
    next();
  } catch (error) {
    return res.status(400).json({
      message: "🚫 Validation Failed..!",
      errors: error.issues,
    });
  }
};

// --------- Create Products Validation Middleware ----
exports.createProductsValidateMiddleWare = (req, res, next) => {
  
  try {
    createProductsValidatorSchema.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json({
      message: "🚫 Validation Failed..!",
      errors: error.issues,
    });
  }
};

// --------- Update Products Validation Middleware ----
exports.updateProductsValidateMiddleWare = (req, res, next) => {
  try {
    updateProductsValidatorSchemaByID.parse(req.params);
    updateProductsValidatorSchemaByBody.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json({
      message: "🚫 Validation Failed..!",
      errors: error.issues,
    });
  }
};




// --------- Delete Products Validation Middleware ----
exports.deleteProductsValidateMiddleWare = (req, res, next) => {
    try {
        deleteProductsValidatorSchemaByID.parse(req.params)
        next()
    } catch (error) {
        return res.status(400).json({
            message: "🚫 Validation Failed...!",
            errors: error.issues
        })
    }
}