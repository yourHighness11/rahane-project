import { Router } from "express";
import Post from "../models/Post";
import { requireAuth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";
import { logRoute } from "../middleware/logger";

const r = Router();

r.get("/posts", requireAuth, logRoute("LIST_POSTS"), async (_req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

r.post(
  "/posts",
  requireAuth,
  requireRoles("EDITOR", "ADMIN"),
  logRoute("CREATE_POST"),
  async (req, res) => {
    const { title, body } = req.body || {};
    if (!title || !body)
      return res.status(400).json({ error: "title and body required" });
    const authorId = (req as any).user.sub;
    const post = await Post.create({ title, body, authorId });
    res.status(201).json(post);
  }
);

r.patch(
  "/posts/:id",
  requireAuth,
  requireRoles("EDITOR", "ADMIN"),
  logRoute("EDIT_POST"),
  async (req, res) => {
    const { title, body } = req.body || {};
    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      { title, body },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "post not found" });
    res.json(updated);
  }
);

r.delete(
  "/posts/:id",
  requireAuth,
  requireRoles("EDITOR", "ADMIN"),
  logRoute("DELETE_POST"),
  async (req, res) => {
    const deleted = await Post.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "post not found" });
    res.json({ ok: true });
  }
);

export default r;
