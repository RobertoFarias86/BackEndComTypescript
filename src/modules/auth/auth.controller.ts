import { Request, Response, Router } from "express";
import bcrypt from "bcryptjs";
import { signJwt } from "../../utils/jwt";
import { findUserByEmail } from "./user.memory";
import { IsEmail, IsString, MinLength } from "class-validator";
import { validateBody } from "../../middlewares/validate.middleware";

class LoginDTO {
  @IsEmail({}, { message: "Email inválido" })
  email!: string;

  @IsString()
  @MinLength(6, { message: "Senha deve ter pelo menos 6 caracteres" })
  password!: string;
}

export const authRouter = Router();

authRouter.post("/login", validateBody(LoginDTO), (req: Request, res: Response) => {
  const { email, password } = req.body as LoginDTO;
  const user = findUserByEmail(email);
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }
  const token = signJwt({ sub: user.id, email: user.email });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});