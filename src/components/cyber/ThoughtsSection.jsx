"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, Download, Eye, X } from "lucide-react";
import ScrambleText from "./ScrambleText";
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

export default function ThoughtsSection({ certificates = [], certCount = 30 }) {
  const [activeNote, setActiveNote] = useState(null);
  const [previewPdf, setPreviewPdf] = useState(null);

  const featuredCert =
    certificates.find((c) => Boolean(c.pdfUrl)) ||
    certificates[0] || {
      title: "Networking & Security Fundamentals",
      issuer: "Cisco",
      issueDate: "2025",
    };

  const featuredPdfUrl =
    featuredCert.pdfUrl ||
    (featuredCert.credentialUrl &&
    featuredCert.credentialUrl.toLowerCase().includes(".pdf")
      ? featuredCert.credentialUrl
      : "");

  const entries = [
    {
      id: "note-1",
      tagLeft: "BACKEND SYSTEMS // ARCHITECTURE",
      tagRight: "FIELD NOTE // 001",
      title: "Designing Judge0 Execution Pipelines & Kaizen AI Resume Parsing",
      summary:
        "How I architected GTECH Code's non-blocking Judge0 code execution with Redis caching, plus Kaizen's Multer + Gemini API resume analysis pipeline.",
      source: "PRANSHUL.DEV",
      cta: "READ NOTE",
      body: [
        "Executing untrusted user code safely requires isolating the runtime from your primary API tier. In GTECH Code, submissions flow through an authenticated Express.js route protected by JWT + Bcrypt.",
        "Instead of blocking Node.js worker threads, submission tokens are queued and cached in Redis so repeated status polls hit memory rather than MongoDB.",
        "In Kaizen, uploaded PDF resumes are streamed via Multer on Express.js and evaluated against structured prompts using the Gemini API, returning actionable bullet improvements straight to the React UI.",
      ],
    },
    {
      id: "cert-1",
      tagLeft: `CERTIFIED // ${(featuredCert.issuer || "CISCO").toUpperCase()}`,
      tagRight: `ARCHIVE // ${certCount || 30}+ CERTS`,
      title: featuredCert.title,
      summary: `Verified credential from ${
        featuredCert.issuer || "Cisco"
      } alongside ${certCount || 30}+ certifications across networking, Security Blue Team, and Simplilearn Node.js.`,
      source: (featuredCert.issuer || "CREDENTIAL").toUpperCase(),
      cta: "VIEW CERTS",
      href: "/certificates",
      pdfUrl: featuredPdfUrl,
      certTitle: featuredCert.title,
    },
  ];

  return (
    <section
      id="thoughts"
      className="cyber-grid-bg relative border-b border-white/[0.08] bg-[#050506] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className="mb-12 border-b border-white/[0.08] pb-8">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF1E38]">
            04
          </span>
          <h2 className="mt-1 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
            <ScrambleText text="THOUGHTS BEYOND CODE" replayOnHover />
          </h2>
          <p className="mt-3 max-w-2xl text-justify font-sans text-sm text-slate-400 sm:text-base">
            Notes from the systems I&apos;m building, testing, and shipping across full-stack architecture, security, and AI workflows.
          </p>
        </div>

        <div className="space-y-6">
          {entries.map((entry, idx) => {
            const isBlue = idx % 2 === 0;
            return (
              <div
                key={entry.id}
                onMouseEnter={() => soundEngine.playHover()}
                className={`group relative overflow-hidden rounded-sm border border-white/[0.12] bg-[#0A0A0E] p-6 transition-all duration-300 sm:p-8 ${
                  isBlue
                    ? "hover:border-[#38BDF8]/75 hover:bg-[#08101E]"
                    : "hover:border-[#FF1E38]/75 hover:bg-[#11090C]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em]">
                  <span className={isBlue ? "text-[#38BDF8]" : "text-[#FF3B52]"}>
                    {entry.tagLeft}
                  </span>
                  <span className="text-slate-500">{entry.tagRight}</span>
                </div>

                <h3
                  className={`mt-4 font-display text-2xl font-bold text-white transition-colors sm:text-3xl ${
                    isBlue ? "group-hover:text-[#60A5FA]" : "group-hover:text-[#FF5C70]"
                  }`}
                >
                  {entry.title}
                </h3>

                <p className="mt-3 max-w-3xl text-justify font-sans text-sm leading-relaxed text-slate-400 sm:text-base">
                  {entry.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                    {entry.href ? (
                      <Award className={`h-4 w-4 ${isBlue ? "text-[#38BDF8]" : "text-[#FF1E38]"}`} />
                    ) : (
                      <BookOpen className={`h-4 w-4 ${isBlue ? "text-[#38BDF8]" : "text-[#FF1E38]"}`} />
                    )}
                    <span>{entry.source}</span>
                  </span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {entry.pdfUrl && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setPreviewPdf({
                              title: entry.certTitle,
                              url: entry.pdfUrl,
                            });
                          }}
                          className="inline-flex items-center gap-1.5 rounded border border-[#38BDF8]/55 bg-[#2563EB]/15 px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-[#60A5FA] transition-colors hover:border-[#38BDF8] hover:text-white"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>PREVIEW PDF</span>
                        </button>
                        <a
                          href={buildPdfProxyUrl(entry.pdfUrl, entry.certTitle, true)}
                          download={`${entry.certTitle || "certificate"}.pdf`}
                          onClick={() => soundEngine.playClick()}
                          className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-[#0E1018] px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-slate-200 transition-colors hover:border-[#FF1E38] hover:text-[#FF475E]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>DOWNLOAD</span>
                        </a>
                      </>
                    )}

                    {entry.href ? (
                      <Link
                        href={entry.href}
                        onClick={() => soundEngine.playClick()}
                        className="inline-flex items-center gap-2 rounded bg-[#E61932] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition-all hover:bg-[#FF1E38] hover:shadow-[0_0_20px_rgba(255,30,56,0.5)]"
                      >
                        <span>{entry.cta}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setActiveNote(entry);
                        }}
                        className="inline-flex items-center gap-2 rounded bg-[#2563EB] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition-all hover:bg-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                      >
                        <span>{entry.cta}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeNote && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActiveNote(null)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#FF1E38]/55 bg-[#09090C] p-6 shadow-[0_0_50px_rgba(255,30,56,0.28)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF3B52]">
                  {activeNote.tagLeft}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {activeNote.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                className="rounded border border-white/15 p-1.5 text-slate-400 hover:border-[#FF1E38] hover:text-[#FF475E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 space-y-4 text-justify font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
              {activeNote.body?.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {previewPdf && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setPreviewPdf(null)}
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
                  {previewPdf.title}
                </h3>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={buildPdfProxyUrl(previewPdf.url, previewPdf.title, true)}
                  download={`${previewPdf.title || "certificate"}.pdf`}
                  className="inline-flex items-center gap-1.5 rounded bg-gradient-to-r from-[#2563EB] to-[#E61932] px-3.5 py-2 font-mono text-xs font-bold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>DOWNLOAD PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewPdf(null)}
                  className="rounded border border-white/15 p-2 text-slate-400 hover:border-[#FF1E38] hover:text-[#FF475E]"
                  aria-label="Close PDF preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-[#14161F]">
              <iframe
                src={buildPdfProxyUrl(previewPdf.url, previewPdf.title, false)}
                title={`${previewPdf.title} PDF Preview`}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
