"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Download, Mail, X } from "lucide-react";
import ScrambleText from "./ScrambleText";
import DotMatrixWordmark from "./DotMatrixWordmark";
import ContactForm from "@/components/ContactForm";
import { soundEngine } from "@/lib/soundEngine";

export default function SiteFooter({ profile }) {
  const [contactOpen, setContactOpen] = useState(false);

  const fullName = profile?.name || "Pranshul";
  const firstName = fullName.split(" ")[0].toUpperCase();
  const socials = profile?.socials || {};
  const resumeUrl = profile?.resumeUrl || "/Pranshul_ResumeNovember.pdf";
  const isProxySupported =
    (resumeUrl.startsWith("/") && !resumeUrl.startsWith("//")) ||
    resumeUrl.includes("res.cloudinary.com");
  const resumeHref = isProxySupported
    ? `/api/media/pdf?${new URLSearchParams({
        url: resumeUrl,
        download: "1",
        name: `${fullName.replace(/\s+/g, "_")}_Resume.pdf`,
      }).toString()}`
    : resumeUrl;

  const rows = [
    { category: "CAREER", label: "LINKEDIN", href: socials.linkedin },
    { category: "CODE", label: "GITHUB", href: socials.github },
    { category: "DSA", label: "LEETCODE", href: socials.leetcode },
    { category: "PRACTICE", label: "GEEKSFORGEEKS", href: socials.gfg },
    {
      category: "EMAIL",
      label: (profile?.email || "threjapranshul@gmail.com").toUpperCase(),
      href: profile?.email ? `mailto:${profile.email}` : "/contact",
    },
  ].filter((r) => r.href);

  return (
    <>
      <footer
        id="contact"
        className="cyber-grid-bg relative overflow-hidden border-t border-white/[0.08] bg-gradient-to-br from-[#071329] via-[#080910] to-[#1D070F] pt-20 text-white sm:pt-24"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(37,99,235,0.2),transparent_48%),radial-gradient(circle_at_82%_32%,rgba(255,30,56,0.18),transparent_48%)]" />
        <div className="relative mx-auto max-w-[1440px] px-6 sm:px-12">
          <div className="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl">
                <ScrambleText text="LET'S CREATE" />
                <br />
                <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#FF3B52] bg-clip-text text-transparent">
                  <ScrambleText text="GOOD STUFF" />
                </span>
                <br />
                <ScrambleText text="TOGETHER" />
              </h2>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setContactOpen(true);
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="inline-flex items-center gap-2 rounded bg-gradient-to-r from-[#2563EB] to-[#E61932] px-5 py-3 font-mono text-xs font-bold tracking-[0.14em] text-white shadow-[0_0_24px_rgba(37,99,235,0.35),0_0_24px_rgba(255,30,56,0.3)] transition-transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>SHOOT A MESSAGE</span>
                </button>

                <a
                  href={resumeHref}
                  target={isProxySupported ? undefined : "_blank"}
                  rel={isProxySupported ? undefined : "noopener noreferrer"}
                  download={`${fullName.replace(/\s+/g, "_")}_Resume.pdf`}
                  onClick={() => soundEngine.playClick()}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="inline-flex items-center gap-2 rounded border border-[#38BDF8]/60 bg-[#0B1222]/80 px-5 py-3 font-mono text-xs font-bold tracking-[0.14em] text-[#60A5FA] transition-colors hover:border-[#FF1E38] hover:bg-[#FF1E38]/15 hover:text-[#FF475E]"
                >
                  <span>DOWNLOAD CV</span>
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="border-t border-white/[0.1] lg:col-span-6">
              {rows.map((row, idx) => {
                const isInternal = row.href.startsWith("/");
                const Tag = isInternal ? Link : "a";
                const extraProps = isInternal
                  ? { href: row.href }
                  : {
                      href: row.href,
                      target: row.href.startsWith("mailto:") ? undefined : "_blank",
                      rel: row.href.startsWith("mailto:") ? undefined : "noopener noreferrer",
                    };
                const isBlue = idx % 2 === 0;

                return (
                  <Tag
                    key={row.category}
                    {...extraProps}
                    onClick={() => soundEngine.playClick()}
                    onMouseEnter={() => soundEngine.playHover()}
                    className={`group flex items-center justify-between border-b border-white/[0.1] py-4 transition-all hover:px-3 ${
                      isBlue ? "hover:bg-[#2563EB]/12" : "hover:bg-[#FF1E38]/12"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-bold tracking-[0.2em] ${
                        isBlue ? "text-[#38BDF8]" : "text-[#FF475E]"
                      }`}
                    >
                      {row.category}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-slate-200 group-hover:text-white sm:text-sm">
                      <span>{row.label}</span>
                      <span className="transition-transform group-hover:translate-x-1">&gt;</span>
                    </span>
                  </Tag>
                );
              })}
            </div>
          </div>

          <div className="border-t border-white/[0.1] pt-4">
            <DotMatrixWordmark text={`PORTFOLIO/${firstName}`} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] py-4 font-mono text-[10px] font-bold tracking-[0.18em] text-slate-400">
            <span>
              © {new Date().getFullYear()} {fullName.toUpperCase()} // ALL RIGHTS RESERVED
            </span>
            <div className="flex items-center gap-4">
              <Link href="/projects" className="transition-colors hover:text-[#38BDF8]">
                PROJECTS
              </Link>
              <Link href="/skills" className="transition-colors hover:text-[#FF475E]">
                SKILLS
              </Link>
              <Link href="/certificates" className="transition-colors hover:text-[#38BDF8]">
                CERTS
              </Link>
              <Link href="/contact" className="transition-colors hover:text-[#FF475E]">
                CONTACT
              </Link>
              <Link href="/admin" className="transition-colors hover:text-[#38BDF8]">
                ADMIN
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {contactOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#FF1E38]/55 bg-[#09090C] p-6 shadow-[0_0_50px_rgba(255,30,56,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF3B52]">
                  // DIRECT TRANSMISSION
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Shoot a Message to {fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="rounded border border-white/15 p-1.5 text-slate-400 hover:border-[#FF1E38] hover:text-[#FF475E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ContactForm />
          </div>
        </div>
      )}
    </>
  );
}
