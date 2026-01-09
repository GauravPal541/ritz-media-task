const config = require("../config/service.config");

module.exports = [
  /**
   * Configuration for console logging
   */
  {
    type: "console",

    // specify options here
    config: {
      service:
        config.SERVICE_NAME +
        "-" +
        config.SERVICE_VERSION +
        "." +
        config.BUILD_NUMBER,
      syslog: true,
    },
  },

  /**
   * Configuration for file logging
   */
  {
    type: "file-rotate",

    // specify options here
    config: {
      service:
        config.SERVICE_NAME +
        "-" +
        config.SERVICE_VERSION +
        "." +
        config.BUILD_NUMBER,
      syslog: true,
      filename: `${config.SERVICE_NAME}.log`,
      dirname: "./log",
      maxSize: "10m",
      maxFiles: "3d",
    },
  },
];
