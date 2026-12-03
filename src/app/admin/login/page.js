"use client";

import { useState } from "react";

export default function AdminLoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        credentials: "same-origin",
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || `Login failed (${res.status}).`);
      }

      if (!data?.ok) {
        throw new Error("Unexpected response from login API.");
      }

      // Full document navigation guarantees the new httpOnly cookie is sent
      // and avoids stale App Router redirect caches.
      window.location.assign("/admin/dashboard");
    } catch (err) {
      if (err.name === "AbortError") {
        setError("Login request timed out. Check your server and database connection.");
      } else {
        setError(err.message || "Login failed.");
      }
      setLoading(false);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <p className="eyebrow">// admin.login()</p>
          <h1 className="mt-2 font-mono text-xl font-bold text-ink">Admin Access</h1>
        </div>

        <form onSubmit={handleSubmit} className="panel space-y-4 p-6">
          <div>
            <label className="label-field" htmlFor="username">
              username
            </label>
            <input
              id="username"
              required
              autoFocus
              value={form.username}
              onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field" htmlFor="password">
              password
            </label>
            <input
              id="password"
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              className="input-field"
            />
          </div>

          {error && <p className="font-mono text-xs text-rose">error: {error}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-60">
            {loading ? "signing in..." : "→ sign_in()"}
          </button>
        </form>
      </div>
    </div>
  );
}
