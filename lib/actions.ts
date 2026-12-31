"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, products } from "./db";

function fail(page: string, message: string): never {
  redirect(`${page}?error=${encodeURIComponent(message)}`);
}

const text = (form: FormData, key: string) => String(form.get(key) ?? "").trim().slice(0, 80);

function number(form: FormData, key: string, page: string, min: number, whole = false) {
  const value = Number(text(form, key));
  if (!text(form, key) || !Number.isFinite(value) || value < min || value > 1_000_000 || (whole && !Number.isInteger(value)))
    fail(page, `Enter a valid ${key}.`);
  return value;
}

export async function addProduct(form: FormData) {
  const name = text(form, "name") || fail("/products", "Enter a product name.");
  const price = Math.round(number(form, "price", "/products", 0.01) * 100);
  const stock = number(form, "stock", "/products", 0, true);
  // Re-adding an existing name updates its price and stock.
  db().prepare("INSERT INTO products (name, price, stock) VALUES (?,?,?) ON CONFLICT(name) DO UPDATE SET price=excluded.price, stock=excluded.stock").run(name, price, stock);
  revalidatePath("/", "layout");
  redirect("/products");
}

export async function createOrder(form: FormData) {
  const lines = products()
    .map((p) => ({ ...p, qty: Number(form.get(`qty-${p.id}`) || 0) }))
    .filter((p) => p.qty !== 0);
  if (!lines.length) fail("/pos", "Enter a quantity for at least one product.");
  const short = lines.find((l) => !Number.isInteger(l.qty) || l.qty < 0 || l.qty > l.stock);
  if (short) fail("/pos", `Invalid quantity or not enough stock for ${short.name}.`);

  const conn = db();
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const payment = ["Cash", "UPI", "Card"].includes(text(form, "payment")) ? text(form, "payment") : "Cash";
  conn.exec("BEGIN");
  try {
    const id = conn.prepare("INSERT INTO orders (customer, payment, total) VALUES (?,?,?)").run(text(form, "customer") || "Walk-in", payment, total).lastInsertRowid;
    for (const l of lines) {
      conn.prepare("INSERT INTO order_items VALUES (?,?,?,?)").run(id, l.name, l.qty, l.price);
      conn.prepare("UPDATE products SET stock = stock - ? WHERE id = ?").run(l.qty, l.id);
    }
    conn.exec("COMMIT");
  } catch (error) {
    conn.exec("ROLLBACK");
    throw error;
  }
  revalidatePath("/", "layout");
  redirect("/orders");
}

export async function addExpense(form: FormData) {
  const title = text(form, "title") || fail("/expenses", "Enter a description.");
  const amount = Math.round(number(form, "amount", "/expenses", 0.01) * 100);
  db().prepare("INSERT INTO expenses (title, amount) VALUES (?,?)").run(title, amount);
  revalidatePath("/", "layout");
  redirect("/expenses");
}
