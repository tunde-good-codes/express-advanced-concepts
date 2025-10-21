class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.name = "APIError";
  }
}

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const globalErrorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      status: "Error",
      message: err.message,
    });
  } else if (err.name === "validationError") {
    res.status(400).json({
      status: "Error",
      message: "validation Error",
    });
  } else {
    res.status(500).json({
      status: "Error",
      message: "An unexpected error occurred",
    });
  }
};

module.exports = { globalErrorHandler, ApiError, asyncHandler };
