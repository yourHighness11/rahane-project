import { Router } from "express";
import User from "../models/User";
import { requireAuth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";
import { logRoute } from "../middleware/logger";

const r = Router();
r.use(requireAuth, requireRoles("ADMIN"));

r.get("/", logRoute("LIST_USERS"), async (_req, res) => {
  const users = await User.find().select("email role createdAt");
  res.json(users);
});

r.patch("/:id/role", logRoute("EDIT_ROLE"), async (req, res) => {
  const { role } = req.body || {};
  if (!["ADMIN", "EDITOR", "VIEWER"].includes(role))
    return res.status(400).json({ error: "invalid role" });
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true }
  ).select("email role");
  if (!updated) return res.status(404).json({ error: "user not found" });
  res.json(updated);
});

r.delete("/:id", logRoute("DELETE_USER"), async (req, res) => {
  const deleted = await User.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "user not found" });
  res.json({ ok: true });
});

export default r;
