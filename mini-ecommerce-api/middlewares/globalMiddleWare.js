// middlewares\globalMiddleWare.js


exports.globalMiddleWare = (req,res,next) => {
    console.log(`⏱️ DATE: ${new Date().toISOString()} -💆METHOD: ${req.method} - PATH: 🛣️ ${req.path}`);
    next()
}