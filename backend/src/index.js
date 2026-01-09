const BlogService = require("./BlogService");
const config = require("./config/service.config");

const mcService = new BlogService(config.SERVICE_NAME);
mcService.start();
