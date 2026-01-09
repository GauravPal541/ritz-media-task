const Service = require("./Service");
const model = require("../models/Blog");

class BlogService extends Service {
  constructor(model) {
    super(model);
    this.model = model;
  }
}

module.exports = new BlogService(model);
