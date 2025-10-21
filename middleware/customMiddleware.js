const addTimeStamp = (req, res, next) => {
  req.timestamp = new Date.toISOString();
  next();
};

const requestLogger = (req, res, next) => {
  const timesStamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const userAgent = req.get("User-Agent");
  console.log(timesStamp, method, url, userAgent);
  next();
};

module.exports = { addTimeStamp, requestLogger };
