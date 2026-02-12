import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
} from "@nestjs/common";
import { TokenProvider } from "./token.provider";

const TOKEN_FORMAT = /^[a-f0-9]{64}$/;

@Controller("api")
export class TokenHandler {
  constructor(private readonly provider: TokenProvider) {}

  @Post("generate-link")
  mintAccessUrl(@Body() payload: { documentName?: string }) {
    return this.provider.mintAccessUrl(payload.documentName);
  }

  @Get("docs/view/:token")
  redeemToken(@Param("token") accessKey: string) {
    if (!TOKEN_FORMAT.test(accessKey)) {
      throw new BadRequestException("Invalid token format");
    }
    return this.provider.redeemToken(accessKey);
  }
}
