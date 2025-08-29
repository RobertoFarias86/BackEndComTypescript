import { Request, Response } from "express";
import { BookingService } from "./booking.service";

export const BookingController = {
  list: (_req: Request, res: Response) => {
    res.json(BookingService.list());
  },
  get: (req: Request, res: Response) => {
    const b = BookingService.get(req.params.id);
    res.json(b);
  },
  create: (req: Request, res: Response) => {
    const b = BookingService.create(req.body);
    res.status(201).json(b);
  },
  update: (req: Request, res: Response) => {
    const b = BookingService.update(req.params.id, req.body);
    res.json(b);
  },
  remove: (req: Request, res: Response) => {
    BookingService.remove(req.params.id);
    res.status(204).send();
  },
};