const logger = require('../utils/logger');

/**
 * 404 Not Found Handler Middleware
 * Handles requests to non-existent routes
 */
const notFoundHandler = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.status = 404;
  
  logger.warn(`404 - ${req.method} ${req.originalUrl}`, {
    ip: req.ip,
    userAgent: req.get('user-agent')
  });
  
  next(error);
};

module.exports = notFoundHandler;
