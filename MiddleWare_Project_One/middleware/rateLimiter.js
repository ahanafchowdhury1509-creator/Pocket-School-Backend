const { createLimiter } = require("./RateLimCreator");

function createRateLimiterMiddleware(options) {
    return createLimiter(options);
}

module.exports = { createRateLimiterMiddleware };
