"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, ExternalLink, Eye, FileText, X } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";

function buildPdfProxyUrl(rawUrl, title, download = false) {
  if (!rawUrl) return "";
  const isProxySupported =
    (rawUrl.startsWith("/") && !rawUrl.startsWith("//")) ||
    rawUrl.includes("res.cloudinary.com");

  if (!isProxySupported) return rawUrl;

  const params = new URLSearchParams({
    url: rawUrl,
    name: `${title || "certificate"}.pdf`,
  });
  if (download) params.set("download", "1");
  return `/api/media/pdf?${params.toString()}`;
}

export default function CertificateCard({ cert }) {
  const [previewOpen, setPreviewOpen] = useState(false);

  const pdfSource =
    cert.pdfUrl ||
    (cert.credentialUrl && cert.credentialUrl.toLowerCase().includes(".pdf")
      ? cert.credentialUrl
      : "");

  const hasImage = Boolean(cert.imageUrl && !cert.imageUrl.toLowerCase().includes(".pdf"));
  const previewUrl = buildPdfProxyUrl(pdfSource, cert.title, false);
  const downloadUrl = buildPdfProxyUrl(pdfSource, cert.title, true);

  return (
    <>
      <article className="group flex h-full flex-col justify-between rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-5 transition-colors hover:border-[#FF1E38]/60 hover:bg-[#11090C]">
        <div>
          {hasImage ? (
            <div className="relative mb-4 h-40 w-full overflow-hidden rounded-sm border border-white/10 bg-[#040406]">
              <Image
                src={cert.imageUrl}
                alt={cert.title}
                fill
                sizes="(max-width: 768px) 95vw, 380px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ) : pdfSource ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPreviewOpen(true);
              }}
              className="mb-4 flex h-40 w-full flex-col items-center justify-center gap-2 rounded-sm border border-[#38BDF8]/30 bg-[#070B14] transition-colors hover:border-[#38BDF8] hover:bg-[#0B1324]"
            >
              <FileText className="h-9 w-9 text-[#38BDF8]" />
              <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-slate-200">
                CERT_DOCUMENT.PDF
              </span>
              <span className="font-mono text-[10px] text-[#60A5FA]">
                CLICK TO PREVIEW
              </span>
            </button>
          ) : null}

          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-white">{cert.title}</h3>
              {cert.issuer && (
                <p className="mt-1 font-mono text-xs text-[#FF3B52]">{cert.issuer}</p>
              )}
            </div>
            <span className="whitespace-nowrap rounded border border-[#FF1E38]/40 bg-[#FF1E38]/12 px-2 py-0.5 font-mono text-[10px] text-[#FF5C70]">
              {pdfSource ? "PDF" : "CERT"}
            </span>
          </div>

          {cert.issueDate && (
            <p className="mt-3 font-mono text-xs text-slate-500">{cert.issueDate}</p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-4">
          {pdfSource && (
            <>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setPreviewOpen(true);
                }}
                onMouseEnter={() => soundEngine.playHover()}
                className="inline-flex items-center gap-1.5 rounded border border-[#38BDF8]/50 bg-[#2563EB]/15 px-3 py-1.5 font-mono text-[11px] font-bold text-[#60A5FA] transition-colors hover:border-[#38BDF8] hover:bg-[#2563EB]/30 hover:text-white"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>PREVIEW</span>
              </button>

              <a
                href={downloadUrl}
                download={`${cert.title || "certificate"}.pdf`}
                onClick={() => soundEngine.playClick()}
                onMouseEnter={() => soundEngine.playHover()}
                className="inline-flex items-center gap-1.5 rounded bg-[#E61932] px-3 py-1.5 font-mono text-[11px] font-bold text-white transition-colors hover:bg-[#FF1E38]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>DOWNLOAD</span>
              </a>
            </>
          )}

          {cert.credentialUrl && cert.credentialUrl !== pdfSource && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-slate-300 underline decoration-white/20 underline-offset-4 hover:text-[#FF3B52] hover:decoration-[#FF1E38]"
            >
              <span>verify</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </article>

      {previewOpen && pdfSource && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#38BDF8]/50 bg-[#08090D] shadow-[0_0_50px_rgba(37,99,235,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0D1018] px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#38BDF8]">
                  // CERTIFICATE_PDF.PREVIEW
                </p>
                <h3 className="truncate font-display text-lg font-bold text-white">
                  {cert.title}
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={downloadUrl}
                  download={`${cert.title || "certificate"}.pdf`}
                  onClick={() => soundEngine.playClick()}
                  className="inline-flex items-center gap-1.5 rounded bg-gradient-to-r from-[#2563EB] to-[#E61932] px-3.5 py-2 font-mono text-xs font-bold text-white transition-opacity hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>DOWNLOAD PDF</span>
                </a>
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-white/15 px-3 py-2 font-mono text-xs text-slate-300 hover:border-[#38BDF8] hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">OPEN TAB</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="rounded border border-white/15 p-2 text-slate-400 hover:border-[#FF1E38] hover:text-[#FF475E]"
                  aria-label="Close PDF preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#14161F]">
              <iframe
                src={previewUrl}
                title={`${cert.title} PDF Preview`}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
