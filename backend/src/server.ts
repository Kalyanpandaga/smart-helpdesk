import app from "./app";
import { PORT } from "./config/env";
import { connectDB } from "./config/db";

(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`[api] listening on port: ${PORT}`);
    });
  } catch (err) {
    console.error("[api] failed to start:", err);
    process.exit(1);
  }
})();
