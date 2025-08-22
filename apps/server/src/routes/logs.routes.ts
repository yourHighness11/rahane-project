import { Router } from "express";
import Log from "../models/Log";
import { requireAuth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";

const r = Router();
r.use(requireAuth, requireRoles("ADMIN"));

r.get("/", async (_req, res) => {
  const logs = await Log.find().sort({ at: -1 }).limit(200);
  res.json(logs);
});

export default r;
