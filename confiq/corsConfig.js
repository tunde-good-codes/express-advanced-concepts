const cors = require("cors");

const configureCors = () => {
  return cors({
    origin: (origin, callback) => {
      const allowedOrigin = [
        "http://localhost:3000",
        "https://localhost:3000",
        "https://mysite.com",
      ];

      if (!origin || allowedOrigin.indexOf(origin) !== -1) {
        callback(null, true); //  permit those urls access
      } else {
        callback(new Error("not allowed by cors"));
      }
    },
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept-Version"],
    exposedHeaders: ["X-Content-Count", "Content-Range"],
    credentials: true, //enable support for cookies
    preflightContinue:false,
    maxAge:600, // avoid sending options request multiple times
    optionsSuccessStatus:204
  });
};


module.exports = {configureCors}