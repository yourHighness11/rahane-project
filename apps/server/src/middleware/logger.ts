import { Request, Response, NextFunction } from "express";
import Log from "../models/Log";

export async function audit(action: string, target?: string, meta?: object) {
  await Log.create({ actor: "system", action, target, meta });
}

export function logRoute(action: string) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const actor = (req as any).user?.email ?? "anonymous";
      await Log.create({
        actor,
        action,
        target: req.originalUrl,
        meta: { method: req.method, body: req.body },
      });
    } catch {}
    next();
  };
}
