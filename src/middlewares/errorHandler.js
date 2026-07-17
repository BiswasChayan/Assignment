const ApiError = require('../utils/ApiError');

// Centralized error handler. Every controller either throws an ApiError
// (via asyncHandler) or lets a Sequelize error bubble up — both are
// normalized to a consistent { success, message } response here.
const errorHandler = (err, req, res, next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    const message = err.errors?.map((e) => e.message).join(', ') || err.message;
    return res.status(400).json({ success: false, message });
  }

  console.error(err);
  return res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
};

module.exports = errorHandler;
