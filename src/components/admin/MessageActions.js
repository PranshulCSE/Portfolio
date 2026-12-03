"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ConfirmDeleteButton from "./ConfirmDeleteButton";

export default function MessageActions({ id, read }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function toggleRead() {
    setLoading(true);
    await fetch(`/api/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !read }),
    });
    setLoading(false);
    router.refresh();
  }

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={toggleRead}
        disabled={loading}
        className="font-mono text-xs text-ink hover:text-mint disabled:opacity-60"
      >
        {read ? "mark_unread()" : "mark_read()"}
      </button>
      <ConfirmDeleteButton endpoint={`/api/messages/${id}`} itemLabel="message" />
    </div>
  );
}
