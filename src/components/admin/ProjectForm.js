"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ImageUploader from "./ImageUploader";

const empty = {
  title: "",
  role: "",
  description: "",
  highlights: "",
  techStack: "",
  imageUrl: "",
  githubUrl: "",
  liveUrl: "",
  featured: false,
  status: "completed",
  order: 0,
};

export default function ProjectForm({ initialData, projectId }) {
  const router = useRouter();
  const isEdit = Boolean(projectId);

  const [form, setForm] = useState(() =>
    initialData
      ? {
          ...empty,
          ...initialData,
          highlights: (initialData.highlights || []).join("\n"),
          techStack: (initialData.techStack || []).join(", "),
        }
      : empty
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const persistedImageRef = useRef(initialData?.imageUrl || "");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleImageDeleted(deletedUrl) {
    if (!isEdit || persistedImageRef.current !== deletedUrl) return;
    try {
      const res = await fetch(`/api/projects/${projectId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: "" }),
      });
      if (res.ok) {
        persistedImageRef.current = "";
        router.refresh();
      }
    } catch {
      // Non-fatal: admin can still upload a new file and save.
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      highlights: form.highlights
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      techStack: form.techStack
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      order: Number(form.order) || 0,
    };

    try {
      const res = await fetch(isEdit ? `/api/projects/${projectId}` : "/api/projects", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Could not save project.");

      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="panel max-w-2xl space-y-5 p-6">
      <div>
        <label className="label-field">title</label>
        <input
          required
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          className="input-field"
        />
      </div>

      <div>
        <label className="label-field">role</label>
        <input
          value={form.role}
          onChange={(e) => update("role", e.target.value)}
          className="input-field"
          placeholder="e.g. Full-Stack Developer"
        />
      </div>

      <div>
        <label className="label-field">description</label>
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          className="input-field resize-none"
        />
      </div>

      <div>
        <label className="label-field">highlights (one per line)</label>
        <textarea
          rows={4}
          value={form.highlights}
          onChange={(e) => update("highlights", e.target.value)}
          className="input-field resize-none"
        />
      </div>

      <div>
        <label className="label-field">tech stack (comma separated)</label>
        <input
          value={form.techStack}
          onChange={(e) => update("techStack", e.target.value)}
          className="input-field"
          placeholder="MERN Stack, Redis, JWT"
        />
      </div>

      <ImageUploader
        mode="image"
        label="project image (cloudinary)"
        value={form.imageUrl}
        onChange={(url) => update("imageUrl", url)}
        onDeleteComplete={handleImageDeleted}
        folder="portfolio/projects"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-field">github url</label>
          <input
            value={form.githubUrl}
            onChange={(e) => update("githubUrl", e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="label-field">live url</label>
          <input
            value={form.liveUrl}
            onChange={(e) => update("liveUrl", e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className="label-field">status</label>
          <select
            value={form.status}
            onChange={(e) => update("status", e.target.value)}
            className="input-field"
          >
            <option value="completed">completed</option>
            <option value="in-progress">in-progress</option>
          </select>
        </div>
        <div>
          <label className="label-field">order</label>
          <input
            type="number"
            value={form.order}
            onChange={(e) => update("order", e.target.value)}
            className="input-field"
          />
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 font-mono text-xs text-ink">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => update("featured", e.target.checked)}
            />
            featured on homepage
          </label>
        </div>
      </div>

      {error && <p className="font-mono text-xs text-rose">error: {error}</p>}

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? "saving..." : isEdit ? "→ save_changes()" : "→ create_project()"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/projects")}
          className="btn-ghost"
        >
          cancel
        </button>
      </div>
    </form>
  );
}
