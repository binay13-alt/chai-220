import { Header, Table, money } from "@/components/ui";
import { addExpense } from "@/lib/actions";
import { all, type Expense } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Expenses({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const list = all<Expense>("SELECT id, title, amount, datetime(created,'localtime') AS created FROM expenses ORDER BY id DESC LIMIT 200");
  return <div className="stack">
    <Header title="Expenses" error={error} />
    <form action={addExpense} className="row">
      <input name="title" placeholder="Description" required />
      <input name="amount" type="number" step="0.01" min="0.01" placeholder="Amount (Rs)" required />
      <button>Add expense</button>
    </form>
    <Table head={["Date", "Description", "Amount"]} empty="No expenses yet." rows={list.map((e) => [e.created, e.title, money(e.amount)])} />
  </div>;
}
