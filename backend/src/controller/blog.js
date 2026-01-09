// Cabinet controller
const Service = require("../service/Blog");
const Controller = require("./Controller");
const logger = require("../logger");

class Blogs extends Controller {
  constructor(Service) {
    super(Service);
    this.service = Service;
  }
}

module.exports = new Blogs(Service);
