// models/Payment.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../sequelize");

const Blog = sequelize.define("blogs", {
  title: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  author: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  image_link: {
    type: DataTypes.STRING,
  },
  short_description: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  deleted: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
  long_description: {
    type: DataTypes.TEXT,
    defaultValue: false,
  },
  published: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
});

module.exports = Blog;
