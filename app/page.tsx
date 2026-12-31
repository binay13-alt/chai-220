import { Header, OrderTable, money } from "@/components/ui";
import { all, orders } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function Home() {
  const today = "date(created,'localtime') = date('now','localtime')";
  const [s] = all<{ sales: number; count: number; expenses: number; low: number }>(`SELECT
    (SELECT coalesce(sum(total),0) FROM orders WHERE ${today}) AS sales,
    (SELECT count(*) FROM orders WHERE ${today}) AS count,
    (SELECT coalesce(sum(amount),0) FROM expenses WHERE ${today}) AS expenses,
    (SELECT count(*) FROM products WHERE stock <= 5) AS low`);
  const stats = [["Today's sales", money(s.sales)], ["Today's orders", s.count], ["Today's expenses", money(s.expenses)], ["Low stock items (5 or fewer)", s.low]];
  return <div className="stack">
    <Header title="Dashboard" />
    <section className="grid-stats">{stats.map(([label, value]) => <article className="stat" key={label}>
      <div className="stat-top">{label}</div><div className="stat-value">{value}</div>
    </article>)}</section>
    <h2 className="section-title">Recent orders</h2>
    <OrderTable list={orders(5)} />
  </div>;
}
