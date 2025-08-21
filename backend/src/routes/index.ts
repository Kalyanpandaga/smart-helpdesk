import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import kbRoutes from "../modules/kb/kb.routes";
import ticketRoutes from "../modules/tickets/ticket.routes";
import configRoutes from "../modules/config/config.routes";

const router = Router();

// Mount all module routes
router.use("/auth", authRoutes);
router.use("/kb", kbRoutes);
router.use("/tickets", ticketRoutes);
router.use("/config", configRoutes);

// Health checks
router.get("/healthz", (_req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

router.get("/readyz", (_req, res) => {
  res.json({ ready: true, timestamp: new Date().toISOString() });
});

export default router;
