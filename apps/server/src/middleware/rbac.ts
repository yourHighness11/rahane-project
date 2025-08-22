import { Request, Response, NextFunction } from "express";

export function requireRoles(...roles: Array<"ADMIN" | "EDITOR" | "VIEWER">) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    if (!user) return res.status(401).json({ error: "Unauthorized" });
    if (!roles.includes(user.role)) {
      return res
        .status(403)
        .json({ error: `Forbidden: requires role ${roles.join(" or ")}` });
    }
    next();
  };
}
