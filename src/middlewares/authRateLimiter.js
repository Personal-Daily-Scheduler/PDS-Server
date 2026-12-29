const { rateLimit } = require("express-rate-limit");

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    result: false,
    message: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.",
  },
});

module.exports = authRateLimiter;
