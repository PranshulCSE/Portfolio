"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, Terminal } from "lucide-react";
import ScrambleText from "./ScrambleText";
import { soundEngine } from "@/lib/soundEngine";

function ArchitecturePreview({ project, idx }) {
  if (project.imageUrl) {
    return (
      <div className="relative h-52 w-full overflow-hidden border border-white/10 bg-[#040406]">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 95vw, 560px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const nodes = (project.techStack || ["React", "Node", "MongoDB"]).slice(0, 4);

  return (
    <div className="relative flex h-52 w-full flex-col justify-between overflow-hidden rounded border border-white/10 bg-[#060609] p-4">
      <div className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF1E38]" />
          <span className="h-2 w-2 rounded-full bg-amber/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[10px] text-slate-400">
            {project.title.toLowerCase().replace(/\s+/g, "-")}.sys
          </span>
        </div>
        <span className="font-mono text-[9px] text-[#38BDF8]">
          PIPELINE_0{idx + 1}
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 px-1 py-4">
        {nodes.map((n, nIdx) => {
          const isBlueNode = (idx + nIdx) % 2 === 0;
          return (
            <div key={n} className="flex flex-1 items-center">
              <div
                className={`w-full rounded border px-2 py-2.5 text-center transition-colors ${
                  isBlueNode
                    ? "border-[#38BDF8]/40 bg-[#081224]/90 shadow-[0_0_16px_rgba(56,189,248,0.12)] group-hover:border-[#38BDF8]"
                    : "border-[#FF1E38]/40 bg-[#14070A]/90 shadow-[0_0_16px_rgba(255,30,56,0.12)] group-hover:border-[#FF1E38]"
                }`}
              >
                <div
                  className={`mx-auto mb-1 h-1.5 w-1.5 rounded-full ${
                    isBlueNode ? "bg-[#38BDF8]" : "bg-[#FF1E38]"
                  }`}
                />
                <p className="truncate font-mono text-[9px] font-semibold text-slate-200">
                  {n}
                </p>
              </div>
              {nIdx < nodes.length - 1 && (
                <div className="h-[1px] w-3 shrink-0 bg-gradient-to-r from-[#38BDF8] to-[#FF1E38]/60 sm:w-5" />
              )}
            </div>
          );
        })}
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <Terminal className="h-3 w-3 text-[#38BDF8]" />
          <span>{project.role || "FULL-STACK ARCHITECTURE"}</span>
        </span>
        <span className="text-[#FF475E]">● LIVE MODULE</span>
      </div>
    </div>
  );
}

export default function BuildsSection({ projects = [] }) {
  const shown = projects.slice(0, 4);
  const inProgressCount = projects.filter((p) => p.status === "in-progress").length;

  return (
    <section
      id="builds"
      className="cyber-grid-bg relative border-b border-white/[0.08] bg-[#050506] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#38BDF8]">
              03
            </span>
            <h2 className="mt-1 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
              <ScrambleText text="FROM IDEAS TO BUILDS" replayOnHover />
            </h2>
          </div>
          <p className="max-w-sm text-justify font-mono text-xs leading-relaxed text-slate-400">
            Autonomous pipelines &amp; full-stack systems turning curiosity into production.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {shown.map((project, idx) => {
            const isBlueCard = idx % 2 === 0;
            return (
              <article
                key={project._id || idx}
                onMouseEnter={() => soundEngine.playHover()}
                className={`group flex flex-col justify-between rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-5 transition-all duration-300 sm:p-6 ${
                  isBlueCard
                    ? "hover:border-[#38BDF8]/70 hover:bg-[#080F1D] hover:shadow-[0_0_40px_-14px_rgba(56,189,248,0.4)]"
                    : "hover:border-[#FF1E38]/70 hover:bg-[#11090C] hover:shadow-[0_0_40px_-14px_rgba(255,30,56,0.42)]"
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em]">
                    <span className="text-slate-400">
                      {(project.role || "FULL-STACK SYSTEM").toUpperCase()}
                    </span>
                    <span
                      className={`rounded border px-2.5 py-0.5 ${
                        isBlueCard
                          ? "border-[#38BDF8]/45 bg-[#2563EB]/15 text-[#60A5FA]"
                          : "border-[#FF1E38]/45 bg-[#FF1E38]/10 text-[#FF475E]"
                      }`}
                    >
                      PROJECT // {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                <ArchitecturePreview project={project} idx={idx} />

                <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-justify font-sans text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                {project.techStack?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-[#060609] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 font-mono text-[11px]">
                <span className="inline-flex items-center gap-2 text-slate-300">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      project.status === "in-progress"
                        ? "animate-pulse bg-[#FF1E38] shadow-[0_0_8px_#FF1E38]"
                        : "bg-emerald-400"
                    }`}
                  />
                  {project.status === "in-progress" ? "ACTIVE BUILD" : "PRODUCTION READY"}
                </span>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundEngine.playClick()}
                      className="inline-flex items-center gap-1.5 rounded border border-white/15 px-2.5 py-1 text-slate-200 transition-colors hover:border-[#FF1E38] hover:text-[#FF475E]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>SOURCE</span>
                    </a>
                  )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundEngine.playClick()}
                        className="inline-flex items-center gap-1 rounded bg-gradient-to-r from-[#2563EB] to-[#E61932] px-2.5 py-1 font-bold text-white transition-opacity hover:opacity-90"
                      >
                        <span>LIVE DEMO</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/projects"
            onClick={() => soundEngine.playClick()}
            onMouseEnter={() => soundEngine.playHover()}
            className="inline-flex items-center gap-3 rounded-full border border-[#38BDF8]/35 bg-[#0A0A0E] px-6 py-3 font-mono text-xs tracking-[0.16em] text-slate-200 transition-all hover:border-[#38BDF8] hover:text-[#60A5FA] hover:shadow-[0_0_24px_rgba(56,189,248,0.3)]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-gradient-to-r from-[#38BDF8] to-[#FF1E38]" />
            <span>
              {inProgressCount > 0
                ? `${projects.length} BUILDS (${inProgressCount} IN PROGRESS) — EXPLORE ALL`
                : `VIEW ALL ${projects.length} PROJECTS`}
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#FF1E38]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
