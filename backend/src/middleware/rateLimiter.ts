import type { Request, Response, NextFunction } from "express";
import ratelimit from "../config/upstash.js";

const rateLimiter = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const key =
      (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
      req.ip ||
      "anonymous";

    const { success } = await ratelimit.limit(key);

    if (!success) {
      res.status(429).json({
        message: "Too many requests. Please try again later.",
      });
      return;
    }

    next();
  } catch (error) {
    console.error("Rate limit error, skipping limiter:", error);
    next();
  }
};

export default rateLimiter;
