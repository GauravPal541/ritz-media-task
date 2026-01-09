const Express = require("express");

const Router = Express.Router();
const blog = require("./blog");

Router.use(blog);

module.exports = Router;
