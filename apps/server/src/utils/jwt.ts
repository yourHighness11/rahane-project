import jwt from "jsonwebtoken";
import { Request, Response } from "express";
const {
  JWT_SECRET = "dev",
  JWT_EXPIRES = "1d",
  COOKIE_NAME = "rbac_token",
} = process.env;

export type JWTPayload = {
  sub: string;
  email: string;
  role: "ADMIN" | "EDITOR" | "VIEWER";
};

export function signJwt(payload: JWTPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
}

export function setAuthCookie(res: Response, token: string) {
  const isProd = process.env.NODE_ENV === "production";
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    maxAge: 24 * 60 * 60 * 1000,
  });
}

export function clearAuthCookie(res: Response) {
  const isProd = process.env.NODE_ENV === "production";
  res.cookie(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    maxAge: 0,
    path: "/",
  });
}
