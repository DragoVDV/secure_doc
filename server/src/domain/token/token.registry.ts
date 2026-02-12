import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { TokenHandler } from "./token.handler";
import { TokenProvider } from "./token.provider";

@Module({
  imports: [ThrottlerModule.forRoot([{ ttl: 60_000, limit: 10 }])],
  controllers: [TokenHandler],
  providers: [
    TokenProvider,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class TokenRegistry {}
