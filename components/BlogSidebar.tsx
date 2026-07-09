"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  { href: "/blog/frontend", label: "Frontend" },
  { href: "/blog/backend", label: "Backend" },
  { href: "/blog/mobile", label: "Mobile" },
];

export default function BlogSidebar() {
  const pathname = usePathname();

  return (
    <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm" aria-label="Blog categories">
      <h2 className="text-lg font-semibold text-slate-900">Explore topics</h2>
      <ul className="mt-4 space-y-2">
        <li>
          <Link href="/blog" className={`block rounded-lg px-3 py-2 text-sm font-medium ${pathname === "/blog" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-white hover:text-blue-600"}`}>
            Overview
          </Link>
        </li>
        {categories.map((category) => (
          <li key={category.href}>
            <Link
              href={category.href}
              className={`block rounded-lg px-3 py-2 text-sm font-medium ${pathname === category.href ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-white hover:text-blue-600"}`}
            >
              {category.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
