"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ImageUploader from "./ImageUploader";
import { parseCloudinaryUrl } from "@/lib/cloudinaryUrl";

const empty = {
  title: "",
  issuer: "",
  issueDate: "",
  credentialUrl: "",
  pdfUrl: "",
  imageUrl: "",
  order: 0,
};

export default function CertificateForm({ initialData, certificateId }) {
  const router = useRouter();
  const isEdit = Boolean(certificateId);

  const [form, setForm] = useState(() => (initialData ? { ...empty, ...initialData } : empty));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const persistedMediaRef = useRef({
    pdfUrl: initialData?.pdfUrl || "",
    imageUrl: initialData?.imageUrl || "",
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleMediaDeleted(field, deletedUrl) {
    const deletedPublicId = parseCloudinaryUrl(deletedUrl)?.publicId;
    const patch = {};

    if (
      field === "pdfUrl" &&
      deletedPublicId &&
      parseCloudinaryUrl(form.imageUrl)?.publicId === deletedPublicId
    ) {
      update("imageUrl", "");
    }

    if (isEdit) {
      if (persistedMediaRef.current[field] === deletedUrl) {
        patch[field] = "";
      }
      if (
        field === "pdfUrl" &&
        deletedPublicId &&
        parseCloudinaryUrl(persistedMediaRef.current.imageUrl)?.publicId === deletedPublicId
      ) {
        patch.imageUrl = "";
      }
      if (Object.keys(patch).length > 0) {
        try {
          const res = await fetch(`/api/certificates/${certificateId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(patch),
          });
          if (res.ok) {
            Object.assign(persistedMediaRef.current, patch);
            router.refresh();
          }
        } catch {
          // Non-fatal: admin can still upload a new file and save.
        }
      }
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = { ...form, order: Number(form.order) || 0 };

    try {
      const res = await fetch(
        isEdit ? `/api/certificates/${certificateId}` : "/api/certificates",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Could not save certificate.");

      router.push("/admin/certificates");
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
        <label className="label-field">issuer</label>
        <input
          value={form.issuer}
          onChange={(e) => update("issuer", e.target.value)}
          className="input-field"
          placeholder="e.g. Cisco"
        />
      </div>

      <div>
        <label className="label-field">issue date</label>
        <input
          value={form.issueDate}
          onChange={(e) => update("issueDate", e.target.value)}
          className="input-field"
          placeholder="e.g. March 2026"
        />
      </div>

      <div>
        <label className="label-field">credential url</label>
        <input
          value={form.credentialUrl}
          onChange={(e) => update("credentialUrl", e.target.value)}
          className="input-field"
        />
      </div>

      <ImageUploader
        mode="pdf"
        label="certificate pdf (cloudinary — preview & download)"
        value={form.pdfUrl}
        onChange={(url) => update("pdfUrl", url)}
        onUploadComplete={(meta) => {
          if (!form.imageUrl && meta?.previewImageUrl) {
            update("imageUrl", meta.previewImageUrl);
          }
        }}
        onDeleteComplete={(deletedUrl) => handleMediaDeleted("pdfUrl", deletedUrl)}
        folder="portfolio/certificates"
      />

      <ImageUploader
        mode="image"
        label="cover / preview image (optional)"
        value={form.imageUrl}
        onChange={(url) => update("imageUrl", url)}
        onDeleteComplete={(deletedUrl) => handleMediaDeleted("imageUrl", deletedUrl)}
        sharedAssetUrls={form.pdfUrl ? [form.pdfUrl] : []}
        folder="portfolio/certificates"
      />

      <div>
        <label className="label-field">order</label>
        <input
          type="number"
          value={form.order}
          onChange={(e) => update("order", e.target.value)}
          className="input-field"
        />
      </div>

      {error && <p className="font-mono text-xs text-rose">error: {error}</p>}

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? "saving..." : isEdit ? "→ save_changes()" : "→ create_certificate()"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/certificates")}
          className="btn-ghost"
        >
          cancel
        </button>
      </div>
    </form>
  );
}
