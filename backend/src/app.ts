import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import routes from "./routes";
import { CORS_ALLOWED_ORIGINS } from "./config/env";
import { errorHandler } from "./common/middlewares/errorHandler";

const app = express();

app.use(
  cors({
    origin: CORS_ALLOWED_ORIGINS,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Mount all routes under /api
app.use("/api", routes);

// Global error handler must come last
app.use(errorHandler);

export default app;
