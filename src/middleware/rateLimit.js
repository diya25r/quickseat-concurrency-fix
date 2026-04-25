const rateLimit = require('express-rate-limit');

const bookingLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: 10, // max 10 requests per IP
  message: {
    status: 429,
    message: "Too many booking attempts. Try again later."
  }
});

module.exports = bookingLimiter;