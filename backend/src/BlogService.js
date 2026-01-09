const Service = require("./Service");
const config = require("./config/service.config");
const db = require("./sequelize");
const models = require("./models/models");
const cors = require("cors");

//add routes
const routes = require("./router/router");

class BlogService extends Service {
  constructor(name) {
    super(name);

    this.App.use(
      cors({
        origin: "*",
        exposedHeaders: "*",
        allowedHeaders: "*",
        methods: "*",
      })
    );

    this.initRoutes();
  }

  initRoutes() {
    /* Load the middleware */
    db.sequelize.sync();
    this.App.use(config.SERVICE_BASE, routes);
  }

  async start() {
    super.start();
  }
}

module.exports = BlogService;
