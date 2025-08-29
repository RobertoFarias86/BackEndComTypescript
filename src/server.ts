import "reflect-metadata";
import { app } from "./app";
import { env } from "./config/env";

app.listen(env.PORT, () => {
  console.log(`API ChargeShare rodando na porta ${env.PORT}`);
});