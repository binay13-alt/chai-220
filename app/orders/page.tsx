import { Header, OrderTable } from "@/components/ui";
import { orders } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function Orders() {
  return <><Header title="Orders (latest 200)" /><OrderTable list={orders(200)} /></>;
}
