"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ConfirmDeleteButton({ endpoint, itemLabel = "item" }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    const res = await fetch(endpoint, { method: "DELETE" });
    setDeleting(false);
    setConfirming(false);
    if (res.ok) {
      router.refresh();
    }
  }

  if (confirming) {
    return (
      <span className="inline-flex items-center gap-2">
        <span className="font-mono text-xs text-muted">delete {itemLabel}?</span>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="font-mono text-xs text-rose hover:underline"
        >
          {deleting ? "deleting..." : "confirm"}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="font-mono text-xs text-muted hover:underline"
        >
          cancel
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="font-mono text-xs text-muted hover:text-rose"
    >
      delete()
    </button>
  );
}
