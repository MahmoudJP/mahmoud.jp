import { createHash } from "node:crypto";
import { Redis } from "@upstash/redis";

const windowMs = 60 * 60 * 1000;
const windowSeconds = Math.ceil(windowMs / 1000);
const maxRequests = 5;
const localRequests = new Map<string, { count: number; resetAt: number }>();

const redisUrl =
  process.env.KV_REST_API_URL?.trim() ||
  process.env.UPSTASH_REDIS_REST_URL?.trim();
const redisToken =
  process.env.KV_REST_API_TOKEN?.trim() ||
  process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

const redis =
  redisUrl && redisToken ? new Redis({ url: redisUrl, token: redisToken }) : null;

function anonymizeIp(ip: string) {
  return createHash("sha256").update(ip).digest("hex").slice(0, 24);
}

function checkLocally(key: string) {
  const now = Date.now();
  const current = localRequests.get(key);

  if (!current || current.resetAt <= now) {
    localRequests.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (current.count >= maxRequests) return false;
  current.count += 1;
  return true;
}

export async function checkPortfolioRateLimit(scope: string, ip: string) {
  const key = `portfolio:v2:${scope}:${anonymizeIp(ip)}`;

  if (redis) {
    try {
      const count = await redis.incr(key);
      if (count === 1) await redis.expire(key, windowSeconds);
      return count <= maxRequests;
    } catch (error) {
      console.error("Portfolio rate limit store unavailable", error);
    }
  }

  return checkLocally(key);
}
