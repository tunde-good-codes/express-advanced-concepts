const rateLimit = require("express-rate-limiter");

const createBasicRateLimiter = (maxRequest, time) => {
  rateLimit({
    max: maxRequest,
    windowsMs: time,
    message: "too many request in " + time + "s please try again",
    standardHeaders:true,
    legacyHeaders:false
  });
};
module.exports = {
    createBasicRateLimiter
}