import { Router } from "express";
import { serviceGroups } from "../data/services.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ services: serviceGroups });
});

export default router;
