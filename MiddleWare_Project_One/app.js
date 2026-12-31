const express = require("express");
const { userAgentTracker } = require("./middleware/UserAgentTracker");
const { createRateLimiterMiddleware } = require("./middleware/rateLimiter");
const {
  FixedWindowCreator,
  TokenBucketCreator,
} = require("./factories/RateLimiterCreator");
const userRoutes = require("./Route/UserRoute");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(userAgentTracker);

const analyticsLimiter = createRateLimiterMiddleware({
  creator: new FixedWindowCreator(),
  config: { windowSize: 60_000, reqLim: 60 },
});
app.use("/analytics", analyticsLimiter, userRoutes);

const llmCostLimiter = createRateLimiterMiddleware({
  creator: new TokenBucketCreator(),
  config: { rate: 50, cap: 200 },
  getCost: (req) => {
    const prompt = req.body?.prompt ?? "";
    return Math.max(1, Math.ceil(prompt.length / 4));
  },
});
app.post("/v1/chat", llmCostLimiter, (req, res) => {
  res.json({ status: "allowed", message: "Forwarded to LLM" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "internal_server_error" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});