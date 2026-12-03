"use client";

import { useState } from "react";
import Link from "next/link";

export default function Topbar() {
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    } finally {
      window.location.assign("/admin/login");
    }
  }

  return (
    <header className="flex items-center justify-between border-b border-line bg-base px-6 py-3.5">
      <Link href="/" className="font-mono text-xs text-muted hover:text-mint">
        ← back_to_site()
      </Link>
      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="font-mono text-xs text-muted hover:text-rose disabled:opacity-60"
      >
        {loggingOut ? "logging out..." : "logout()"}
      </button>
    </header>
  );
}
