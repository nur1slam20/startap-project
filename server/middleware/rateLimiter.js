// Simple in-memory rate limiter
// For production, use Redis or a proper rate limiting library

const requestCounts = new Map();
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 100;

export const rateLimiter = (req, res, next) => {
  const ip = req.headers["x-forwarded-for"] || req.ip || "unknown";
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW;

  // Clean old entries
  if (requestCounts.has(ip)) {
    const requests = requestCounts.get(ip).filter((time) => time > windowStart);
    requestCounts.set(ip, requests);
  } else {
    requestCounts.set(ip, []);
  }

  const requests = requestCounts.get(ip);

  if (requests.length >= MAX_REQUESTS) {
    return res.status(429).json({
      error: "Too many requests. Please try again later.",
      retryAfter: Math.ceil(RATE_LIMIT_WINDOW / 1000),
    });
  }

  requests.push(now);
  next();
};



