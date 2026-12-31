class TokenBucket {
    constructor(config = {}) {
        this.cap = config.cap ?? 5;
        this.rate = config.rate ?? 1;
        this.tokens = this.cap;
        this.last = Date.now();
    }

    allowRequest(cost = 1) {
        const now = Date.now();
        const elapsedSeconds = (now - this.last) / 1000;
        this.tokens = Math.min(
            this.cap,
            this.tokens + elapsedSeconds * this.rate
        );
        this.last = now;

        if (this.tokens >= cost) {
            this.tokens -= cost;
            return true;
        }
        return false;
    }

    getRetryAfterSec(cost = 1) {
        const missing = Math.max(0, cost - this.tokens);
        return this.rate > 0
            ? Math.max(1, Math.ceil(missing / this.rate))
            : 1;
    }
}

class LeakyBucket {
    constructor(config = {}) {
        this.cap = config.cap ?? 5;
        this.rate = config.rate ?? 1;
        this.queue = [];
        this.lastLeak = Date.now();
    }

    _leak(now = Date.now()) {
        if (this.rate <= 0) return;
        const elapsedSeconds = (now - this.lastLeak) / 1000;
        const leakCount = Math.floor(elapsedSeconds * this.rate);
        if (leakCount > 0) {
            this.queue.splice(0, leakCount);
            this.lastLeak += leakCount * (1000 / this.rate);
        }
    }

    allowRequest(reqId = Date.now()) {
        const now = Date.now();
        this._leak(now);
        if (this.queue.length >= this.cap) return false;
        this.queue.push(reqId);
        return true;
    }

    getRetryAfterSec() {
        return this.rate > 0 ? Math.max(1, Math.ceil(1 / this.rate)) : 1;
    }
}

class FixedWindowCounter {
    constructor(config = {}) {
        this.windowSize = config.windowSize ?? config.windowsSize ?? 60_000;
        this.reqLimit = config.reqLim ?? config.reqLimit ?? 5;
        this.start = Date.now();
        this.count = 0;
    }

    _refillWindow(now = Date.now()) {
        if (now - this.start >= this.windowSize) {
            this.start = now;
            this.count = 0;
        }
    }

    allowRequest(cost = 1) {
        const now = Date.now();
        this._refillWindow(now);
        if (this.count + cost > this.reqLimit) return false;
        this.count += cost;
        return true;
    }

    allowReq(cost = 1) {
        return this.allowRequest(cost);
    }

    getRetryAfterSec(now = Date.now()) {
        this._refillWindow(now);
        const remaining = Math.max(0, this.windowSize - (now - this.start));
        return Math.max(1, Math.ceil(remaining / 1000));
    }
}

module.exports = {
    TockenBucket: TokenBucket,
    TokenBucket,
    LeakyBucket,
    FixedWindowCounter,
};