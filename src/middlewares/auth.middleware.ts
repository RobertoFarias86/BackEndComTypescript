import { NextFunction, Request, Response } from "express";
import { HttpError } from "./error.middleware";
import { verifyJwt } from "../utils/jwt";

export function authGuard(req: Request, _res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) {
    return next(new HttpError(401, "Token ausente ou inválido"));
  }
  try {
    const token = auth.substring(7);
    const payload = verifyJwt(token);
    (req as any).user = payload;
    next();
  } catch {
    next(new HttpError(401, "Token inválido ou expirado"));
  }
}