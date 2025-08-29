import express from "express";
import cors from "cors";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";

import { apiRouter } from "./routes";
import { errorMiddleware, HttpError } from "./middlewares/error.middleware";
import { openapiSpec } from "./docs/openapi";

export const app = express();


app.use(morgan("dev"));


app.use(cors());
app.use(express.json());


app.get("/health", (_req, res) => res.json({ status: "ok" }));


app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));


app.use("/api", apiRouter);


app.use((_req, _res, next) => next(new HttpError(404, "Rota não encontrada")));


app.use(errorMiddleware);