# CHAI 360 — Tea Business Management System

## Overview
A web application for a tea business to manage products, stock, billing, orders and daily expenses.

## Modules
| Module | Function |
|---|---|
| Dashboard | Today's sales, orders, expenses and low-stock count |
| POS & Billing | Create a bill (Cash / UPI / Card); stock reduces automatically |
| Orders | Order history |
| Products & Stock | Add or update products, prices and stock |
| Expenses | Record and view expenses |

## Technology
Next.js (App Router), React, TypeScript, SQLite (built into Node.js).

## How to run
1. Install Node.js LTS (22.13 or newer) from https://nodejs.org.
2. Extract the ZIP.
3. Windows: double-click `start.bat`. macOS/Linux: `sh start.sh`.
4. Open http://localhost:3000.

The first run needs internet and takes a few minutes. No database setup is needed.
Data is saved in `data/chai360.db`; copy that file to back up.
After editing code, delete the `.next` folder, or use `npm run dev`.

## Project structure
`app/` pages and API · `components/` shared UI · `lib/` database and actions · `shared/` utilities · `docs/` documentation

## Limitations and future scope
No login, so run it only on your own computer. Customer management, reports, settings and online payments are not included.
