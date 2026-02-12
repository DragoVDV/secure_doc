# Secure Doc

One-time link sharing for sensitive documents. Generate a temporary link, send it to someone, and it expires after a single view.

## How it works

1. Pick a document from the dashboard
2. Click "Generate Link" - you get a unique URL
3. Whoever opens that link sees the document name once
4. The link is dead after that (or after 15 min, whichever comes first)

## Stack

- **Frontend** - Next.js 14, React 18, Tailwind CSS
- **Backend** - NestJS on Bun runtime
- **Database** - SQLite (in-memory)

## Project structure

```
web/          → next.js frontend
server/       → nestjs api
```

## Getting started

You'll need [Bun](https://bun.sh) and Node.js installed.

### Backend

```bash
cd server
bun install
bun run bootstrap.ts
```

Runs on http://localhost:3001

### Frontend

```bash
cd web
npm install
npm run dev
```

Runs on http://localhost:3000

## Environment variables

| Variable | Where | Default | Description |
|---|---|---|---|
| `CLIENT_ORIGIN` | server | `http://localhost:3000` | Frontend URL used when generating links |
| `UPSTREAM_API` | web | `http://localhost:3001` | Backend URL for API proxy |

## API

**POST** `/api/generate-link`

```json
{ "documentName": "report.pdf" }
→ { "link": "http://localhost:3000/docs/view/<token>" }
```

**GET** `/api/docs/view/:token`

```json
→ { "documentName": "report.pdf" }   // 200 on first visit
→ { "error": "..." }                 // 404 on second visit
```

## Notes

- Links are single-use - once someone opens it, it's gone
- Tokens expire after 15 minutes regardless
- DB is in-memory so everything resets on server restart
- No auth right now, would need to add that before any real usage
