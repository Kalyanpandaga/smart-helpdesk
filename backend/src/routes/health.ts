import { Router } from "express";

const router = Router();

router.get("/healthz", (_req, res) => {
  res.json({ status: "ok", service: "api" });
});

router.get("/readyz", (_req, res) => {
  res.json({ ready: true });
});

export default router;
