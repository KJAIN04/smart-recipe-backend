// Define custom error response formats if needed later
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.stack);

  // Set default values
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    // include stack only in development
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = { errorHandler };
