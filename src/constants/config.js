require("dotenv").config({ quiet: true });

const DEFAULT_CORS_ORIGIN = "http://localhost:5173,https://pdsdiary.com";

const CONFIG = {
  MONGODB_ENDPOINT: process.env.MONGODB_ENDPOINT,
  BCRYPT_FACTOR: Number(process.env.BCRYPT_COST_FACTOR),
  SECRET_KEY: process.env.JWT_SECRET_KEY,
  CORS_ORIGINS: (process.env.CORS_ORIGIN || DEFAULT_CORS_ORIGIN)
    .split(",")
    .map((origin) => origin.trim()),
  TRUST_PROXY_HOPS: Number(process.env.TRUST_PROXY_HOPS || 1),
};

module.exports = CONFIG;
