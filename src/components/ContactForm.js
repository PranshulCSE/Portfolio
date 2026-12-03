"use client";

import { useState } from "react";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    setEmailSent(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Something went wrong. Try again.");
      }

      setEmailSent(Boolean(data?.emailStatus?.autoReplySent));
      setStatus("sent");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  }

  if (status === "sent") {
    return (
      <div className="panel p-6">
        <p className="font-mono text-sm text-mint">✓ message sent</p>
        <p className="mt-2 text-justify text-sm text-muted">
          {emailSent
            ? "Greetings from Pranshul! An auto-reply confirmation has been sent to your email — I am a little bit busy right now and will get back to you soon."
            : "Thanks for reaching out — your message is saved and I'll reply to your email soon."}
        </p>
        <button onClick={() => setStatus("idle")} className="btn-ghost mt-5">
          send_another()
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="panel space-y-5 p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-field" htmlFor="name">
            name
          </label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="input-field"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="label-field" htmlFor="email">
            email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="input-field"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label className="label-field" htmlFor="subject">
          subject (optional)
        </label>
        <input
          id="subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className="input-field"
          placeholder="What's this about?"
        />
      </div>

      <div>
        <label className="label-field" htmlFor="message">
          message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          className="input-field resize-none"
          placeholder="Tell me a bit about the opportunity or project..."
        />
      </div>

      {status === "error" && (
        <p className="font-mono text-xs text-rose">error: {errorMsg}</p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
        {status === "sending" ? "sending..." : "→ send_message()"}
      </button>
    </form>
  );
}
