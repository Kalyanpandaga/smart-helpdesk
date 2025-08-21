import express from "express";
import cors from "cors";
import healthRouter from "./routes/health";
import { CORS_ALLOWED_ORIGINS } from "./config/env";

const app = express();

app.use(
  cors({
    origin: CORS_ALLOWED_ORIGINS,
    credentials: true,
  })
);
app.use(express.json());

// Mount routes
app.use("/", healthRouter);

export default app;
