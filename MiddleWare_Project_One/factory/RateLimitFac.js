const {
    FixedWindowCounter,
    TokenBucket,
    LeakyBucket,
} = require("../middleware/RateLim");

class RateLimiterCreator {
    createLimiter(config) {
        throw new Error("createLimiter is not implemented");
    }
}

class FixedWindowCreator extends RateLimiterCreator {
    createLimiter(config) {
        return new FixedWindowCounter(config);
    }
}

class TokenBucketCreator extends RateLimiterCreator {
    createLimiter(config) {
        return new TokenBucket(config);
    }
}

class LeakyBucketCreator extends RateLimiterCreator {
    createLimiter(config) {
        return new LeakyBucket(config);
    }
}

module.exports = {
    RateLimiterCreator,
    FixedWindowCreator,
    FixedWindowController: FixedWindowCreator,
    TokenBucketCreator,
    TokenBucketController: TokenBucketCreator,
    LeakyBucketCreator,
    LeakyBucketController: LeakyBucketCreator,
};