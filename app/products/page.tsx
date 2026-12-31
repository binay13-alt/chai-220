import { Header, Table, money } from "@/components/ui";
import { addProduct } from "@/lib/actions";
import { products } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Products({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <div className="stack">
    <Header title="Products & Stock" error={error} />
    <form action={addProduct} className="row">
      <input name="name" placeholder="Product name" required />
      <input name="price" type="number" step="0.01" min="0.01" placeholder="Price (₹)" required />
      <input name="stock" type="number" min="0" placeholder="Stock quantity" required />
      <button>Save product</button>
    </form>
    <p className="stat-note">To change price or stock, save again with the same product name.</p>
    <Table head={["Product", "Price", "Stock"]} empty="No products yet." rows={products().map((p) => [p.name, money(p.price), p.stock])} />
  </div>;
}
