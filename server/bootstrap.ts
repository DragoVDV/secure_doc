import { NestFactory } from "@nestjs/core";
import "./src/core/database.setup";
import { TokenRegistry } from "./src/domain/token/token.registry";

async function initializeServer() {
  const app = await NestFactory.create(TokenRegistry);
  app.enableCors({
    origin: process.env.CLIENT_ORIGIN ?? "http://localhost:3000",
    methods: ["GET", "POST"],
  });
  await app.listen(process.env.PORT ?? 3001);
}
initializeServer();
