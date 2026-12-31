import { Header, Table, money } from "@/components/ui";
import { createOrder } from "@/lib/actions";
import { products } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Pos({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <>
    <Header title="POS & Billing" error={error} />
    <form action={createOrder} className="stack">
      <Table head={["Product", "Price", "In stock", "Quantity"]} empty="Add products first, under Products & Stock."
        rows={products().map((p) => [p.name, money(p.price), p.stock,
          <input key={p.id} className="qty" type="number" name={`qty-${p.id}`} min={0} max={p.stock} step={1} aria-label={`Quantity of ${p.name}`} />])} />
      <div className="row">
        <input name="customer" placeholder="Customer name (optional)" />
        <select name="payment" aria-label="Payment method"><option>Cash</option><option>UPI</option><option>Card</option></select>
        <button>Create bill</button>
      </div>
    </form>
  </>;
}
