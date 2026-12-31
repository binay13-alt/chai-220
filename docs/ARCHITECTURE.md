# Architecture

Browser → Next.js server-rendered pages (`app/`) → server actions (`lib/actions.ts`) → SQLite (`lib/db.ts`).

Inputs are validated on the server. A bill, its items and the stock update are saved in one transaction. Money is stored in paise.
