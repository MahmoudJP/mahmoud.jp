import { Redis } from "@upstash/redis";
import { createHmac } from "node:crypto";

type AnalyticsItem = { label: string; value: number };
type TrackEvent = { path: string; referrer: string; country: string; device: string; visitorId: string };

export type AnalyticsSummary = {
  updatedAt: string;
  visitors: number;
  pageViews: number;
  pages: AnalyticsItem[];
  referrers: AnalyticsItem[];
  countries: AnalyticsItem[];
  devices: AnalyticsItem[];
  periodDays: number;
};

const PREFIX = "mahmoud:analytics:v3";
const DAYS = 30;
const DAY_SECONDS = 86400;
const MAX_DAILY_EVENTS = 5000;

const TRACK_PAGE_VIEW = `
local total = tonumber(redis.call("HGET", KEYS[1], "pageViews") or "0")
if total >= tonumber(ARGV[1]) then return 0 end
redis.call("HINCRBY", KEYS[1], "pageViews", 1)
for n = 4, 7 do redis.call("HINCRBY", KEYS[1], ARGV[n], 1) end
if redis.call("SADD", KEYS[2], ARGV[3]) == 1 then
  redis.call("HINCRBY", KEYS[1], "visitors", 1)
end
redis.call("EXPIRE", KEYS[1], ARGV[2])
redis.call("EXPIRE", KEYS[2], 172800)
return 1`;

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? new Redis({ url, token }) : null;
}

function utcDay(time: number) {
  return new Date(time).toISOString().slice(0, 10);
}

export function createVisitorId(input: { ip: string; userAgent: string; salt: string }) {
  return createHmac("sha256", input.salt).update(JSON.stringify([
    utcDay(Date.now()), input.ip, input.userAgent,
  ])).digest("hex");
}

export async function trackPageView(event: TrackEvent) {
  const redis = getRedis();
  if (!redis) return;
  const date = utcDay(Date.now());
  await redis.eval(TRACK_PAGE_VIEW, [`${PREFIX}:days:${date}`, `${PREFIX}:visitors:${date}`], [
    MAX_DAILY_EVENTS, DAYS * DAY_SECONDS, event.visitorId,
    `page:${event.path}`, `referrer:${event.referrer}`, `country:${event.country}`, `device:${event.device}`,
  ]);
}

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  const now = Date.now();
  const days = Array.from({ length: DAYS }, (_, index) => utcDay(now - index * DAY_SECONDS * 1000));
  const redis = getRedis();
  const totals = new Map<string, number>();
  let updatedAt = days[0];
  if (redis) {
    const pipeline = redis.pipeline();
    for (const date of days) pipeline.hgetall(`${PREFIX}:days:${date}`);
    const rows = await pipeline.exec<(Record<string, number | string> | null)[]>();
    updatedAt = days[rows.findIndex((row) => row?.pageViews)] ?? days[0];
    for (const row of rows) {
      for (const [field, count] of Object.entries(row ?? {})) {
        totals.set(field, (totals.get(field) ?? 0) + (Number(count) || 0));
      }
    }
  }
  function top(type: string) {
    const prefix = type + ":";
    return Array.from(totals)
      .filter(([key]) => key.startsWith(prefix))
      .map(([key, value]) => ({ label: key.slice(prefix.length), value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }
  return {
    updatedAt,
    visitors: totals.get("visitors") ?? 0,
    pageViews: totals.get("pageViews") ?? 0,
    pages: top("page"),
    referrers: top("referrer"),
    countries: top("country"),
    devices: top("device"),
    periodDays: DAYS,
  };
}
