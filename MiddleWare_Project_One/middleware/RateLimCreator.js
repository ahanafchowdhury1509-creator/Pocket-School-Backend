function createLimiter(options = {}) {
    const creator = options.creator;
    if (!creator || typeof creator.createLimiter !== "function") {
        throw new Error("A valid RateLimiterCreator instance is required");
    }

    const config = options.config ?? {};
    const stores = new Map();

    return (req, res, next) => {
        const key = req.headers["x-api-key"] || req.ip || "anonymous";
        if (!stores.has(key)) {
            stores.set(key, creator.createLimiter(config));
        }

        const limiter = stores.get(key);
        const cost =
            typeof options.getCost === "function"
                ? options.getCost(req)
                : typeof options.getcost === "function"
                    ? options.getcost(req)
                    : 1;

        if (!limiter.allowRequest(cost)) {
            const retryAfter =
                typeof limiter.getRetryAfterSec === "function"
                    ? limiter.getRetryAfterSec(cost)
                    : 1;
            res.setHeader("Retry-After", String(retryAfter));
            return res.status(429).json({
                error: "rate_limit_exceeded",
                key,
                retryAfterSec: retryAfter,
            });
        }

        return next();
    };
}

module.exports = { createLimiter };