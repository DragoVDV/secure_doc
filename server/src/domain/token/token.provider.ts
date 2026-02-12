import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { randomBytes } from "node:crypto";
import { store } from "../../core/database.setup";

const TOKEN_FORMAT = /^[a-f0-9]{64}$/;

@Injectable()
export class TokenProvider {
  private static readonly KEY_LENGTH = 32;
  private static readonly VALIDITY_WINDOW_MIN = 15;

  mintAccessUrl(fileLabel?: string) {
    const label = this.validateLabel(fileLabel);
    const accessKey = this.generateAccessKey();
    const validUntil = this.computeDeadline();

    store.run(
      `INSERT INTO ephemeral_tokens (access_key, file_label, consumed_at, valid_until)
       VALUES (?, ?, NULL, ?)`,
      [accessKey, label, validUntil]
    );

    const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:3000";
    return { link: `${clientOrigin}/docs/view/${accessKey}` };
  }

  redeemToken(accessKey: string) {
    if (!TOKEN_FORMAT.test(accessKey)) {
      throw new NotFoundException({ error: "Token unavailable or expired." });
    }

    const now = new Date().toISOString();

    const result = store.run(
      `UPDATE ephemeral_tokens
       SET consumed_at = ?
       WHERE access_key = ?
         AND consumed_at IS NULL
         AND valid_until > ?`,
      [now, accessKey, now]
    );

    if (result.changes === 0) {
      throw new NotFoundException({ error: "Token unavailable or expired." });
    }

    const row = store
      .query(`SELECT file_label FROM ephemeral_tokens WHERE access_key = ?`)
      .get(accessKey) as { file_label: string };

    return { documentName: row.file_label };
  }

  private validateLabel(input?: string): string {
    const trimmed = input?.trim();
    if (!trimmed) throw new BadRequestException("Document name is required");
    if (trimmed.length > 255)
      throw new BadRequestException("Document name too long");
    if (!/^[\w\s.\-()]+$/.test(trimmed))
      throw new BadRequestException(
        "Document name contains invalid characters"
      );
    return trimmed;
  }

  private generateAccessKey(): string {
    return randomBytes(TokenProvider.KEY_LENGTH).toString("hex");
  }

  private computeDeadline(): string {
    return new Date(
      Date.now() + TokenProvider.VALIDITY_WINDOW_MIN * 60_000
    ).toISOString();
  }
}
