import { NextFunction, Request, Response } from "express";

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function errorMiddleware(err: any, _req: Request, res: Response, _next: NextFunction) {
  const status = err.status || 500;
  const message = err.message || "Erro interno do servidor";
  if (process.env.NODE_ENV !== "test") console.error("[ERROR]", err);
  res.status(status).json({ error: message });
}