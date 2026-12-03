"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/admin/dashboard", label: "dashboard" },
  { href: "/admin/projects", label: "projects" },
  { href: "/admin/certificates", label: "certificates" },
  { href: "/admin/profile", label: "profile" },
  { href: "/admin/messages", label: "messages" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-line bg-surface">
      <div className="border-b border-line px-5 py-4 font-mono text-sm text-ink">
        <span className="text-mint">$</span> admin
      </div>
      <nav className="flex flex-col py-3">
        {NAV.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 px-5 py-2.5 font-mono text-sm transition-colors ${
                active ? "bg-elevated text-mint" : "text-muted hover:text-ink"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-mint" : "bg-line"}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
