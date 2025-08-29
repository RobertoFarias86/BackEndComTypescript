import { Router } from "express";
import { BookingController } from "./booking.controller";
import { validateBody } from "../../middlewares/validate.middleware";
import { CreateBookingDTO, UpdateBookingDTO } from "./booking.dto";

export const bookingRouter = Router();

bookingRouter.get("/", BookingController.list);
bookingRouter.get("/:id", BookingController.get);
bookingRouter.post("/", validateBody(CreateBookingDTO), BookingController.create);
bookingRouter.put("/:id", validateBody(UpdateBookingDTO), BookingController.update);
bookingRouter.delete("/:id", BookingController.remove);