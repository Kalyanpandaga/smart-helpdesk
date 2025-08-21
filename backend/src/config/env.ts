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

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;
if (!JWT_SECRET_KEY) {
  throw new Error("❌ Missing JWT_SECRET_KEY in environment variables");
}

export { MONGO_URI, PORT, CORS_ALLOWED_ORIGINS, JWT_SECRET_KEY };
