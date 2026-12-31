import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

const globalDb = globalThis as unknown as { chaiDb?: DatabaseSync };

function open() {
  const dir = join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(join(dir, "chai360.db"));
  // Money is stored as integer paise to avoid rounding errors.
  db.exec(`
    PRAGMA busy_timeout = 5000;
    BEGIN IMMEDIATE;
    CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, price INTEGER NOT NULL, stock INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY, customer TEXT NOT NULL, payment TEXT NOT NULL, total INTEGER NOT NULL, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE IF NOT EXISTS order_items (order_id INTEGER NOT NULL REFERENCES orders(id), name TEXT NOT NULL, qty INTEGER NOT NULL, price INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS expenses (id INTEGER PRIMARY KEY, title TEXT NOT NULL, amount INTEGER NOT NULL, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    COMMIT;
  `);
  return db;
}

export const db = () => (globalDb.chaiDb ??= open());
export const all = <T>(sql: string) => db().prepare(sql).all() as unknown as T[];

export type Product = { id: number; name: string; price: number; stock: number };
export type Order = { id: number; customer: string; payment: string; total: number; created: string; items: string };
export type Expense = { id: number; title: string; amount: number; created: string };

export const products = () => all<Product>("SELECT * FROM products ORDER BY name");
export const orders = (limit: number) =>
  all<Order>(`SELECT o.id, o.customer, o.payment, o.total, datetime(o.created,'localtime') AS created,
    group_concat(i.name || ' × ' || i.qty, ', ') AS items
    FROM orders o JOIN order_items i ON i.order_id = o.id GROUP BY o.id ORDER BY o.id DESC LIMIT ${Math.trunc(limit)}`);
