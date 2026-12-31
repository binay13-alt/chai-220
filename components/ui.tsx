import { formatINR } from "@/shared/utils/currency";
import type { Order } from "@/lib/db";

export const money = (paise: number) => formatINR(paise / 100);

export function Header({ title, error }: { title: string; error?: string }) {
  return <header style={{ marginBottom: 24 }}><h1>{title}</h1>{error && <div className="notice error" role="alert">{error}</div>}</header>;
}

export function Table({ head, rows, empty }: { head: string[]; rows: React.ReactNode[][]; empty: string }) {
  return <div className="panel table-wrap"><table>
    <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.length ? rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>) : <tr><td colSpan={head.length}>{empty}</td></tr>}</tbody>
  </table></div>;
}

export function OrderTable({ list }: { list: Order[] }) {
  return <Table head={["Order", "Customer", "Items", "Payment", "Date", "Amount"]} empty="No orders yet."
    rows={list.map((o) => [`#${o.id}`, o.customer, o.items, o.payment, o.created, money(o.total)])} />;
}
