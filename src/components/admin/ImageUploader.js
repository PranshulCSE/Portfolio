"use client";

import { useEffect, useRef, useState } from "react";
import { parseCloudinaryUrl } from "@/lib/cloudinaryUrl";

export default function ImageUploader({
  value,
  onChange,
  folder = "portfolio",
  mode = "image",
  label,
  placeholder,
  onUploadComplete,
  onDeleteComplete,
  sharedAssetUrls = [],
}) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  const isPdfMode = mode === "pdf";
  const resolvedLabel = label || (isPdfMode ? "pdf document (cloudinary)" : "image (cloudinary)");
  const resolvedPlaceholder =
    placeholder || (isPdfMode ? "or paste a PDF URL directly" : "or paste an image URL directly");
  const acceptAttr = isPdfMode ? "application/pdf,.pdf" : "image/*";

  const cloudinaryAsset = parseCloudinaryUrl(value);
  const isDerivedSharedAsset = Boolean(
    cloudinaryAsset &&
      sharedAssetUrls.some(
        (otherUrl) => parseCloudinaryUrl(otherUrl)?.publicId === cloudinaryAsset.publicId
      )
  );
  const requiresCloudinaryDelete = Boolean(cloudinaryAsset && !isDerivedSharedAsset);
  const uploadLocked = uploading || deleting || requiresCloudinaryDelete || isDerivedSharedAsset;

  useEffect(() => {
    if (!value) {
      setConfirmingDelete(false);
      setShowPdfPreview(false);
    }
  }, [value]);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (requiresCloudinaryDelete) {
      setError("Delete the current Cloudinary file first before uploading a new one.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setError("");
    setNotice("");
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      formData.append("kind", isPdfMode ? "pdf" : "image");

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || "Upload failed.");

      onChange(data.url);
      onUploadComplete?.(data);
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleDeleteFromCloudinary() {
    if (!value || !requiresCloudinaryDelete) return;
    const deletedUrl = value;

    setError("");
    setNotice("");
    setDeleting(true);
    try {
      const res = await fetch("/api/upload", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: deletedUrl }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || "Could not delete file from Cloudinary.");

      if (fileInputRef.current) fileInputRef.current.value = "";
      setConfirmingDelete(false);
      setShowPdfPreview(false);
      onChange("");
      await onDeleteComplete?.(deletedUrl, data);
      setNotice(
        data?.alreadyMissing
          ? "Asset was already absent in Cloudinary — cleared link. Ready to upload new file."
          : "✓ Deleted from Cloudinary — you can now upload a new file."
      );
    } catch (err) {
      setError(err.message || "Could not delete file from Cloudinary.");
    } finally {
      setDeleting(false);
    }
  }

  const proxyUrl = value ? `/api/media/pdf?url=${encodeURIComponent(value)}` : "";

  return (
    <div className="space-y-2">
      <label className="label-field">{resolvedLabel}</label>
      <div className="flex items-start gap-4">
        {isPdfMode ? (
          <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-md border border-line bg-elevated font-mono text-[10px] text-ink">
            <span className={value ? "font-bold text-mint" : "text-muted"}>
              {value ? "PDF ✓" : "NO PDF"}
            </span>
          </div>
        ) : value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt=""
            className="h-16 w-16 shrink-0 rounded-md border border-line object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md border border-dashed border-line font-mono text-[10px] text-muted">
            none
          </div>
        )}

        <div className="min-w-0 flex-1">
          <input
            ref={fileInputRef}
            type="file"
            accept={acceptAttr}
            onChange={handleFile}
            disabled={uploadLocked}
            className="block w-full font-mono text-xs text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border file:border-line file:bg-elevated file:px-3 file:py-1.5 file:font-mono file:text-xs file:text-ink hover:file:border-mint disabled:cursor-not-allowed disabled:opacity-50 file:disabled:cursor-not-allowed"
          />
          <input
            type="text"
            placeholder={resolvedPlaceholder}
            value={value || ""}
            readOnly={requiresCloudinaryDelete || isDerivedSharedAsset}
            onChange={(e) => {
              setNotice("");
              onChange(e.target.value);
            }}
            title={
              requiresCloudinaryDelete
                ? "Delete the current Cloudinary file first to upload or enter a new URL."
                : undefined
            }
            className={`input-field mt-2 ${
              requiresCloudinaryDelete || isDerivedSharedAsset ? "cursor-default opacity-80" : ""
            }`}
          />

          {requiresCloudinaryDelete && (
            <div className="mt-2 rounded-md border border-line bg-elevated/70 p-2.5 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="truncate text-[11px] text-muted">
                  cloudinary: <span className="text-ink">{cloudinaryAsset.fileName}</span>
                </span>
                {!confirmingDelete ? (
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => {
                      setError("");
                      setConfirmingDelete(true);
                    }}
                    className="rounded border border-rose/50 bg-rose/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-rose transition-colors hover:bg-rose/20 disabled:opacity-60"
                  >
                    delete from cloudinary
                  </button>
                ) : (
                  <span className="inline-flex flex-wrap items-center gap-2">
                    <span className="text-[11px] text-amber">delete permanently?</span>
                    <button
                      type="button"
                      disabled={deleting}
                      onClick={handleDeleteFromCloudinary}
                      className="rounded bg-rose px-2 py-0.5 text-[11px] font-bold text-white hover:bg-rose/90 disabled:opacity-60"
                    >
                      {deleting ? "deleting..." : "confirm"}
                    </button>
                    <button
                      type="button"
                      disabled={deleting}
                      onClick={() => setConfirmingDelete(false)}
                      className="text-[11px] text-muted hover:text-ink hover:underline"
                    >
                      cancel
                    </button>
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-[11px] text-muted">
                Delete the current Cloudinary file first before uploading a new one (prevents storage quota buildup).
              </p>
            </div>
          )}

          {isDerivedSharedAsset && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-elevated/70 p-2.5 font-mono text-[11px]">
              <span className="text-muted">
                Derived preview from the attached PDF (uses no extra Cloudinary storage).
              </span>
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setNotice("Unlinked derived preview — you can upload a custom image.");
                }}
                className="text-rose hover:underline"
              >
                unlink preview
              </button>
            </div>
          )}

          {uploading && (
            <p className="mt-1 font-mono text-xs text-mint">uploading to cloudinary...</p>
          )}
          {deleting && (
            <p className="mt-1 font-mono text-xs text-amber">deleting from cloudinary...</p>
          )}
          {notice && <p className="mt-1 font-mono text-xs text-emerald-400">{notice}</p>}
          {error && <p className="mt-1 font-mono text-xs text-rose">error: {error}</p>}

          {value && (isPdfMode || !requiresCloudinaryDelete) && !isDerivedSharedAsset && (
            <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-xs">
              {isPdfMode && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowPdfPreview((s) => !s)}
                    className="text-mint hover:underline"
                  >
                    {showPdfPreview ? "hide preview" : "preview pdf"}
                  </button>
                  <a
                    href={`${proxyUrl}&download=1`}
                    className="text-muted hover:text-ink hover:underline"
                  >
                    download pdf
                  </a>
                </>
              )}
              {!requiresCloudinaryDelete && (
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    setShowPdfPreview(false);
                    setNotice("");
                  }}
                  className="text-rose hover:underline"
                >
                  clear
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {isPdfMode && showPdfPreview && value && (
        <div className="mt-3 overflow-hidden rounded-md border border-line bg-base">
          <iframe
            src={proxyUrl}
            title="PDF Preview"
            className="h-72 w-full bg-white"
          />
        </div>
      )}
    </div>
  );
}
