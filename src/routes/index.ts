import { Router } from "express";
import { authRouter } from "../modules/auth/auth.controller";
import { authGuard } from "../middlewares/auth.middleware";
import { bookingRouter } from "../modules/bookings/booking.routes";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/bookings", authGuard, bookingRouter); 