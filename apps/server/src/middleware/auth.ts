import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const { JWT_SECRET = "dev", COOKIE_NAME = "rbac_token" } = process.env;

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    const bearer = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
    const cookieToken = (req as any).cookies?.[COOKIE_NAME];
    const token = bearer || cookieToken;
    if (!token)
      return res.status(401).json({ error: "Unauthorized: missing token" });

    const payload = jwt.verify(token, JWT_SECRET) as any;
    (req as any).user = payload; // {sub,email,role}
    return next();
  } catch {
    return res
      .status(401)
      .json({ error: "Unauthorized: invalid or expired token" });
  }
}
