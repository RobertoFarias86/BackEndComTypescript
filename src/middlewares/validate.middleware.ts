import { plainToInstance, ClassConstructor } from "class-transformer";
import { validate } from "class-validator";
import { NextFunction, Request, Response } from "express";
import { HttpError } from "./error.middleware";

export function validateBody<T extends object>(Dto: ClassConstructor<T>) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    const dto = plainToInstance(Dto, req.body);

   
    const errors = await validate(dto as object, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    if (errors.length) {
      const messages = errors.flatMap((e) =>
        e.constraints ? Object.values(e.constraints) : [`Campo inválido: ${e.property}`]
      );
      return next(new HttpError(400, messages.join("; ")));
    }

    
    req.body = dto as T;
    next();
  };
}