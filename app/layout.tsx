import type { Metadata } from "next";
import Link from "next/link";
import { ChartNoAxesCombined, CircleDollarSign, ClipboardList, Coffee, ShoppingBag } from "lucide-react";
import "./globals.css";
import AdBackground from "@/components/AdBackground";

export const metadata: Metadata = { title: "CHAI 360 | Business Management", description: "Tea business operations and management platform" };

const menu = [
  { href: "/", name: "Overview", icon: ChartNoAxesCombined },
  { href: "/pos", name: "POS & Billing", icon: ClipboardList },
  { href: "/orders", name: "Orders", icon: ShoppingBag },
  { href: "/products", name: "Products & Stock", icon: Coffee },
  { href: "/expenses", name: "Expenses", icon: CircleDollarSign }
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
return <html lang="en"><body><AdBackground /><div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">☕</div> CHAI 360</div>
      <nav>{menu.map(({ href, name, icon: Icon }) => <Link key={href} className="nav-link" href={href}><Icon size={17} />{name}</Link>)}</nav>
    </aside>
    <main className="main">{children}</main>
  </div></body></html>;
}
