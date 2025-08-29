import jwt, { SignOptions, Secret } from "jsonwebtoken";
import { env } from "../config/env";


export type TokenPayload = { sub: string; email: string };


const secret: Secret = env.JWT_SECRET as Secret;


const options: SignOptions = { expiresIn: env.JWT_EXPIRES_IN as any };

export function signJwt(payload: TokenPayload): string {
  
  return jwt.sign(payload, secret, options);
}

export function verifyJwt(token: string): TokenPayload {
  return jwt.verify(token, secret) as TokenPayload;
}