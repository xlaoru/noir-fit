import Redis from "ioredis"

const redisUrl =
  process.env.REDIS_URL ?? process.env.KV_URL ?? "redis://127.0.0.1:6379"

const redis = new Redis(redisUrl)

export default redis
