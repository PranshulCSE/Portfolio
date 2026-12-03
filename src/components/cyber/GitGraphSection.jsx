"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Flame, GitBranch, GitCommit, Trophy } from "lucide-react";
import ScrambleText from "./ScrambleText";
import { soundEngine } from "@/lib/soundEngine";

const THEMES = {
  cyber: {
    label: "CYBER",
    cells: [
      "bg-[#10131C] border-white/[0.05]",
      "bg-[#102A4C] border-[#38BDF8]/25",
      "bg-[#1D4ED8] border-[#38BDF8]/40",
      "bg-[#38BDF8] border-[#7DD3FC]/70",
      "bg-[#FF1E38] border-[#FF5C70]/80 shadow-[0_0_8px_rgba(255,30,56,0.5)]",
    ],
  },
  crimson: {
    label: "CRIMSON",
    cells: [
      "bg-[#121014] border-white/[0.05]",
      "bg-[#3B0D16] border-[#FF1E38]/20",
      "bg-[#7F1D2C] border-[#FF1E38]/35",
      "bg-[#C81E35] border-[#FF475E]/60",
      "bg-[#FF1E38] border-[#FF8594]/80 shadow-[0_0_8px_rgba(255,30,56,0.5)]",
    ],
  },
  github: {
    label: "CLASSIC",
    cells: [
      "bg-[#161B22] border-white/[0.05]",
      "bg-[#0E4429] border-[#006D32]/40",
      "bg-[#006D32] border-[#26A641]/40",
      "bg-[#26A641] border-[#39D353]/50",
      "bg-[#39D353] border-[#6EE787]/70 shadow-[0_0_8px_rgba(57,211,83,0.45)]",
    ],
  },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function extractGithubUsername(githubUrl) {
  if (!githubUrl) return "pranshulcse";
  try {
    const cleaned = githubUrl.trim().replace(/\/+$/, "");
    const parts = cleaned.split("/");
    const last = parts[parts.length - 1];
    return /^[a-zA-Z0-9-]{1,39}$/.test(last) ? last : "pranshulcse";
  } catch {
    return "pranshulcse";
  }
}

export default function GitGraphSection({ profile }) {
  const username = extractGithubUsername(profile?.socials?.github);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [themeKey, setThemeKey] = useState("cyber");
  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    fetch(`/api/github/contributions?username=${encodeURIComponent(username)}`)
      .then((res) => res.json().then((body) => ({ ok: res.ok, body })))
      .then(({ ok, body }) => {
        if (!active) return;
        if (!ok || body?.error) {
          setError(body?.error || "Could not load GitHub contributions.");
        } else {
          setData(body);
        }
      })
      .catch(() => {
        if (active) setError("Could not reach GitHub contributions feed.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [username]);

  // Group days into Sunday..Saturday week columns
  const { weeks, monthLabels } = useMemo(() => {
    const days = data?.days || [];
    if (days.length === 0) return { weeks: [], monthLabels: [] };

    const firstDate = new Date(`${days[0].date}T00:00:00Z`);
    const padStart = firstDate.getUTCDay(); // 0=Sun
    const padded = [
      ...Array.from({ length: padStart }, () => null),
      ...days,
    ];

    const cols = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }

    const labels = [];
    let lastMonth = -1;
    cols.forEach((col, colIdx) => {
      const firstReal = col.find(Boolean);
      if (!firstReal) return;
      const m = new Date(`${firstReal.date}T00:00:00Z`).getUTCMonth();
      if (m !== lastMonth) {
        labels.push({ colIdx, label: MONTHS[m] });
        lastMonth = m;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [data]);

  const palette = THEMES[themeKey] || THEMES.cyber;

  return (
    <section
      id="git-graph"
      className="cyber-grid-bg relative border-b border-white/[0.08] bg-[#050506] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_35%,rgba(37,99,235,0.12),transparent_48%),radial-gradient(circle_at_82%_65%,rgba(255,30,56,0.1),transparent_48%)]" />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#38BDF8]">
              GIT // CONTRIBUTION MATRIX
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              <ScrambleText text="COMMIT TELEMETRY" replayOnHover />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded border border-white/10 bg-[#0A0B10] p-1 font-mono text-[10px]">
              {Object.entries(THEMES).map(([k, t]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setThemeKey(k);
                  }}
                  className={`rounded px-2.5 py-1 tracking-wider transition-colors ${
                    themeKey === k
                      ? "bg-gradient-to-r from-[#2563EB] to-[#E61932] font-bold text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <a
              href={data?.profileUrl || `https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="inline-flex items-center gap-1.5 rounded border border-[#38BDF8]/55 bg-[#0B1222]/85 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-[#60A5FA] transition-colors hover:border-[#FF1E38] hover:text-[#FF475E]"
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>@{username.toUpperCase()}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Stat Tiles */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-slate-400">
              <GitCommit className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>YEARLY COMMITS</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              {loading ? "—" : (data?.totalContributions ?? 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-slate-400">
              <Flame className="h-3.5 w-3.5 text-[#FF1E38]" />
              <span>CURRENT STREAK</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#FF475E] sm:text-3xl">
              {loading ? "—" : `${data?.currentStreak ?? 0}d`}
            </p>
          </div>

          <div className="rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-slate-400">
              <Trophy className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>LONGEST STREAK</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#38BDF8] sm:text-3xl">
              {loading ? "—" : `${data?.longestStreak ?? 0}d`}
            </p>
          </div>

          <div className="rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-slate-400">
              <GitBranch className="h-3.5 w-3.5 text-emerald-400" />
              <span>ACTIVE DAYS</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              {loading ? "—" : `${data?.activeDays ?? 0}`}
            </p>
          </div>
        </div>

        {/* Contribution Matrix Panel */}
        <div className="rounded-sm border border-white/[0.1] bg-[#08090E] p-5 sm:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="text-slate-300">
              {hoveredDay ? (
                <>
                  <span className="text-[#38BDF8]">$</span>{" "}
                  {hoveredDay.label || `${hoveredDay.count} contributions on ${hoveredDay.date}`}
                </>
              ) : (
                <>
                  <span className="text-[#FF1E38]">$</span> Hover any commit cell to inspect daily activity
                </>
              )}
            </span>

            {data?.publicRepos !== null && data?.publicRepos !== undefined && (
              <span className="text-[11px] text-slate-500">
                PUBLIC REPOS: <span className="text-slate-300">{data.publicRepos}</span>
              </span>
            )}
          </div>

          {loading ? (
            <div className="flex h-36 items-center justify-center font-mono text-xs text-slate-400">
              syncing github.com/users/{username}/contributions...
            </div>
          ) : error ? (
            <div className="flex h-32 items-center justify-center font-mono text-xs text-[#FF475E]">
              {error}
            </div>
          ) : (
            <div className="overflow-x-auto pb-2">
              <div className="inline-block min-w-full">
                {/* Month labels */}
                <div className="mb-2 flex pl-8 font-mono text-[10px] text-slate-500">
                  <div className="relative h-4 w-full">
                    {monthLabels.map((m) => (
                      <span
                        key={`${m.label}-${m.colIdx}`}
                        className="absolute top-0"
                        style={{ left: `${m.colIdx * 15}px` }}
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Weekday column + 53-week grid */}
                <div className="flex gap-2">
                  <div className="flex w-6 shrink-0 flex-col justify-between py-0.5 font-mono text-[9px] text-slate-500">
                    <span>&nbsp;</span>
                    <span>Mon</span>
                    <span>&nbsp;</span>
                    <span>Wed</span>
                    <span>&nbsp;</span>
                    <span>Fri</span>
                    <span>&nbsp;</span>
                  </div>

                  <div className="flex gap-[3px]">
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px]">
                        {Array.from({ length: 7 }).map((_, dIdx) => {
                          const cell = week[dIdx];
                          if (!cell) {
                            return <div key={dIdx} className="h-[12px] w-[12px]" />;
                          }
                          const levelIdx = Math.max(0, Math.min(4, cell.level || 0));
                          return (
                            <div
                              key={cell.date}
                              onMouseEnter={() => {
                                setHoveredDay(cell);
                              }}
                              onMouseLeave={() => setHoveredDay(null)}
                              title={cell.label || `${cell.count} contributions on ${cell.date}`}
                              className={`h-[12px] w-[12px] rounded-[2px] border transition-transform duration-150 hover:scale-125 ${palette.cells[levelIdx]}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3 font-mono text-[10px] text-slate-500">
            <span>SOURCE // GITHUB.COM/{username.toUpperCase()}</span>
            <div className="flex items-center gap-1.5">
              <span>LESS</span>
              {palette.cells.map((cls, i) => (
                <span key={i} className={`h-2.5 w-2.5 rounded-[2px] border ${cls}`} />
              ))}
              <span>MORE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
