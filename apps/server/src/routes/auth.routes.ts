import { Router } from "express";
import User from "../models/User";
import { hash, compareHash } from "../utils/hash";
import { signJwt, setAuthCookie, clearAuthCookie } from "../utils/jwt";
import { requireAuth } from "../middleware/auth";

const r = Router();

// register (DEV/demo only)
r.post("/register", async (req, res) => {
  const { email, password, role = "VIEWER" } = req.body || {};
  if (!email || !password)
    return res.status(400).json({ error: "email and password are required" });
  const existing = await User.findOne({ email });
  if (existing)
    return res.status(409).json({ error: "email already registered" });
  const user = await User.create({
    email,
    passwordHash: await hash(password),
    role,
  });
  return res
    .status(201)
    .json({ id: user.id, email: user.email, role: user.role });
});

r.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "invalid credentials" });
  const ok = await compareHash(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "invalid credentials" });
  const token = signJwt({ sub: user.id, email: user.email, role: user.role });
  setAuthCookie(res, token);
  return res.json({
    token,
    user: { id: user.id, email: user.email, role: user.role },
  });
});

r.post("/logout", (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

r.get("/me", requireAuth, (req, res) => {
  const { sub, email, role } = (req as any).user;
  res.json({ id: sub, email, role });
});

export default r;
