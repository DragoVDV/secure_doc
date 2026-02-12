import { Database } from "bun:sqlite";

export const store = new Database(":memory:");

store.run(`
  CREATE TABLE IF NOT EXISTS ephemeral_tokens (
    access_key TEXT PRIMARY KEY,
    file_label TEXT NOT NULL,
    consumed_at TEXT,
    valid_until TEXT NOT NULL
  )
`);

setInterval(() => {
  store.run(
    `DELETE FROM ephemeral_tokens WHERE valid_until < ? OR consumed_at IS NOT NULL`,
    [new Date().toISOString()]
  );
}, 5 * 60_000);
