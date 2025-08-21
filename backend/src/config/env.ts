import dotenv from "dotenv";
dotenv.config();

const PORT = process.env.PORT || 5000;

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  throw new Error("❌ Missing MONGO_URI in environment variables");
}

const CORS_ALLOWED_ORIGINS = process.env.CORS_ALLOWED_ORIGINS?.split(",") || [];
if (CORS_ALLOWED_ORIGINS.length === 0) {
  throw new Error("❌ Missing CORS_ALLOWED_ORIGINS in environment variables");
}

const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
if (!JWT_ACCESS_SECRET) {
  throw new Error("❌ Missing JWT_ACCESS_SECRET in environment variables");
}

const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
if (!JWT_REFRESH_SECRET) {
  throw new Error("❌ Missing JWT_REFRESH_SECRET in environment variables");
}

// Agentic workflow configuration
const STUB_MODE =
  process.env.STUB_MODE === "true" || !process.env.OPENAI_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const AUTO_CLOSE_ENABLED = process.env.AUTO_CLOSE_ENABLED === "true";
const CONFIDENCE_THRESHOLD = parseFloat(
  process.env.CONFIDENCE_THRESHOLD || "0.78"
);

export {
  MONGO_URI,
  PORT,
  CORS_ALLOWED_ORIGINS,
  JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET,
  STUB_MODE,
  OPENAI_API_KEY,
  AUTO_CLOSE_ENABLED,
  CONFIDENCE_THRESHOLD,
};
