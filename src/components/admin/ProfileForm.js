"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ImageUploader from "./ImageUploader";

function skillsToText(skills) {
  return (skills || []).map((g) => `${g.category}: ${g.items.join(", ")}`).join("\n");
}
function textToSkills(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [category, rest] = line.split(":");
      return {
        category: (category || "").trim(),
        items: (rest || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
    });
}

function educationToText(education) {
  return (education || [])
    .map((e) => `${e.school} | ${e.degree} | ${e.duration}`)
    .join("\n");
}
function textToEducation(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [school, degree, duration] = line.split("|").map((s) => (s || "").trim());
      return { school, degree, duration };
    });
}

function experienceToText(experience) {
  return (experience || [])
    .map((e) => {
      const header = `${e.company} | ${e.role} | ${e.location} | ${e.duration}`;
      const points = (e.points || []).map((p) => `- ${p}`).join("\n");
      return points ? `${header}\n${points}` : header;
    })
    .join("\n\n");
}
function textToExperience(text) {
  return text
    .split("\n\n")
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split("\n");
      const [company, role, location, duration] = lines[0].split("|").map((s) => (s || "").trim());
      const points = lines
        .slice(1)
        .filter((l) => l.trim().startsWith("-"))
        .map((l) => l.replace(/^-\s*/, "").trim());
      return { company, role, location, duration, points };
    });
}

export default function ProfileForm({ initialData }) {
  const router = useRouter();
  const [form, setForm] = useState(() => ({
    name: initialData?.name || "",
    title: initialData?.title || "",
    tagline: initialData?.tagline || "",
    summary: initialData?.summary || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    location: initialData?.location || "",
    avatarUrl: initialData?.avatarUrl || "",
    resumeUrl: initialData?.resumeUrl || "",
    github: initialData?.socials?.github || "",
    linkedin: initialData?.socials?.linkedin || "",
    leetcode: initialData?.socials?.leetcode || "",
    gfg: initialData?.socials?.gfg || "",
    problemsSolved: initialData?.stats?.problemsSolved || "",
    streak: initialData?.stats?.streak || "",
    certificatesStat: initialData?.stats?.certificates || "",
    mentored: initialData?.stats?.mentored || "",
    skillsText: skillsToText(initialData?.skills),
    educationText: educationToText(initialData?.education),
    experienceText: experienceToText(initialData?.experience),
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const persistedMediaRef = useRef({
    avatarUrl: initialData?.avatarUrl || "",
    resumeUrl: initialData?.resumeUrl || "",
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setSaved(false);
  }

  async function handleMediaDeleted(field, deletedUrl) {
    if (persistedMediaRef.current[field] !== deletedUrl) return;
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: "" }),
      });
      if (res.ok) {
        persistedMediaRef.current[field] = "";
        router.refresh();
      }
    } catch {
      // Non-fatal: admin can still upload a new file and click save_profile().
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      name: form.name,
      title: form.title,
      tagline: form.tagline,
      summary: form.summary,
      email: form.email,
      phone: form.phone,
      location: form.location,
      avatarUrl: form.avatarUrl,
      resumeUrl: form.resumeUrl,
      socials: {
        github: form.github,
        linkedin: form.linkedin,
        leetcode: form.leetcode,
        gfg: form.gfg,
      },
      stats: {
        problemsSolved: form.problemsSolved,
        streak: form.streak,
        certificates: form.certificatesStat,
        mentored: form.mentored,
      },
      skills: textToSkills(form.skillsText),
      education: textToEducation(form.educationText),
      experience: textToExperience(form.experienceText),
    };

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Could not save profile.");
      persistedMediaRef.current = {
        avatarUrl: form.avatarUrl,
        resumeUrl: form.resumeUrl,
      };
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
      <section className="panel space-y-5 p-6">
        <h2 className="font-mono text-sm font-semibold text-mint">basics</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label-field">name</label>
            <input value={form.name} onChange={(e) => update("name", e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="label-field">title</label>
            <input value={form.title} onChange={(e) => update("title", e.target.value)} className="input-field" />
          </div>
        </div>
        <div>
          <label className="label-field">tagline</label>
          <input value={form.tagline} onChange={(e) => update("tagline", e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="label-field">summary</label>
          <textarea rows={4} value={form.summary} onChange={(e) => update("summary", e.target.value)} className="input-field resize-none" />
        </div>
        <ImageUploader
          label="profile photo (cloudinary)"
          value={form.avatarUrl}
          onChange={(url) => update("avatarUrl", url)}
          onDeleteComplete={(deletedUrl) => handleMediaDeleted("avatarUrl", deletedUrl)}
          folder="portfolio/avatar"
        />
      </section>

      <section className="panel space-y-5 p-6">
        <h2 className="font-mono text-sm font-semibold text-mint">contact</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label-field">email</label>
            <input value={form.email} onChange={(e) => update("email", e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="label-field">phone</label>
            <input value={form.phone} onChange={(e) => update("phone", e.target.value)} className="input-field" />
          </div>
        </div>
        <div>
          <label className="label-field">location</label>
          <input value={form.location} onChange={(e) => update("location", e.target.value)} className="input-field" />
        </div>
        <ImageUploader
          mode="pdf"
          label="cv / resume pdf (cloudinary)"
          value={form.resumeUrl}
          onChange={(url) => update("resumeUrl", url)}
          onDeleteComplete={(deletedUrl) => handleMediaDeleted("resumeUrl", deletedUrl)}
          folder="portfolio/resume"
          placeholder="/Pranshul_ResumeNovember.pdf or Cloudinary PDF URL"
        />
      </section>

      <section className="panel space-y-5 p-6">
        <h2 className="font-mono text-sm font-semibold text-mint">social links</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label-field">github</label>
            <input value={form.github} onChange={(e) => update("github", e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="label-field">linkedin</label>
            <input value={form.linkedin} onChange={(e) => update("linkedin", e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="label-field">leetcode</label>
            <input value={form.leetcode} onChange={(e) => update("leetcode", e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="label-field">geeksforgeeks</label>
            <input value={form.gfg} onChange={(e) => update("gfg", e.target.value)} className="input-field" />
          </div>
        </div>
      </section>

      <section className="panel space-y-5 p-6">
        <h2 className="font-mono text-sm font-semibold text-mint">homepage stats</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label-field">problems solved</label>
            <input value={form.problemsSolved} onChange={(e) => update("problemsSolved", e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="label-field">streak</label>
            <input value={form.streak} onChange={(e) => update("streak", e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="label-field">certificates</label>
            <input value={form.certificatesStat} onChange={(e) => update("certificatesStat", e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="label-field">mentored</label>
            <input value={form.mentored} onChange={(e) => update("mentored", e.target.value)} className="input-field" />
          </div>
        </div>
      </section>

      <section className="panel space-y-3 p-6">
        <h2 className="font-mono text-sm font-semibold text-mint">skills</h2>
        <p className="text-xs text-muted">One category per line: <code className="text-ink">Category: item1, item2, item3</code></p>
        <textarea
          rows={6}
          value={form.skillsText}
          onChange={(e) => update("skillsText", e.target.value)}
          className="input-field resize-none font-mono"
        />
      </section>

      <section className="panel space-y-3 p-6">
        <h2 className="font-mono text-sm font-semibold text-mint">education</h2>
        <p className="text-xs text-muted">One entry per line: <code className="text-ink">School | Degree | Duration</code></p>
        <textarea
          rows={3}
          value={form.educationText}
          onChange={(e) => update("educationText", e.target.value)}
          className="input-field resize-none font-mono"
        />
      </section>

      <section className="panel space-y-3 p-6">
        <h2 className="font-mono text-sm font-semibold text-mint">experience</h2>
        <p className="text-xs text-muted">
          Separate entries with a blank line. First line: <code className="text-ink">Company | Role | Location | Duration</code>, then bullet points starting with <code className="text-ink">-</code>
        </p>
        <textarea
          rows={12}
          value={form.experienceText}
          onChange={(e) => update("experienceText", e.target.value)}
          className="input-field resize-none font-mono"
        />
      </section>

      {error && <p className="font-mono text-xs text-rose">error: {error}</p>}
      {saved && <p className="font-mono text-xs text-mint">✓ profile saved</p>}

      <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
        {saving ? "saving..." : "→ save_profile()"}
      </button>
    </form>
  );
}
