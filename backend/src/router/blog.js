// Ejections Router

const BlogController = require("../controller/blog");
const Express = require("express");
const Router = Express.Router();

Router.post("/blog", BlogController.post);
Router.get("/blogs", BlogController.getAll);
Router.get("/blog", BlogController.get);
Router.delete("/blog", BlogController.delete);
Router.patch("/blog", BlogController.patch);

module.exports = Router;
