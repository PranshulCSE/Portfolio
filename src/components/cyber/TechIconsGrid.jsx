"use client";

import { soundEngine } from "@/lib/soundEngine";

function TechIconTile({ name, bg, children }) {
  return (
    <div
      onMouseEnter={() => soundEngine.playHover()}
      title={name}
      className="group relative flex flex-col items-center gap-1.5"
    >
      <div
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 shadow-[0_6px_20px_rgba(0,0,0,0.45)] transition-all duration-200 group-hover:-translate-y-1 group-hover:scale-105 group-hover:border-[#FF1E38]/75 group-hover:shadow-[0_10px_24px_-4px_rgba(255,30,56,0.4)] sm:h-16 sm:w-16"
        style={{ backgroundColor: bg }}
      >
        {children}
      </div>
      <span className="font-mono text-[10px] tracking-wide text-slate-400 transition-colors group-hover:text-white">
        {name}
      </span>
    </div>
  );
}

export default function TechIconsGrid({ extraSkills = [] }) {
  const knownNames = new Set([
    "c++", "java", "javascript", "javascript (es6+)", "typescript", "html5", "css3",
    "react", "react.js", "redux", "tailwind", "tailwind css", "bootstrap",
    "node", "node.js", "express", "express.js", "mongodb", "redis", "mysql",
    "git", "github", "vs code", "postman", "docker", "aws ec2",
    "gemini api", "cursor", "claude", "claude (ai-assisted dev)", "judge0 api", "razorpay api", "multer",
    "rest apis", "jwt", "bcrypt", "vercel", "netlify",
    "data structures & algorithms", "oops", "operating systems", "computer networks", "time complexity analysis", "sdlc", "agile",
  ]);

  const unmappedFromAdmin = extraSkills.filter((s) => !knownNames.has(s.toLowerCase()));

  const fundamentals = [
    "Data Structures & Algorithms",
    "OOPS",
    "Operating Systems",
    "Computer Networks",
    "Time Complexity",
    "REST APIs",
    "JWT & Bcrypt",
    "SDLC & Agile",
    "Vercel",
    "Netlify",
    ...unmappedFromAdmin,
  ];

  return (
    <div className="rounded-sm border border-[#050506] bg-[#08090D] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#FF1E38] shadow-[0_0_10px_#FF1E38]" />
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-white">
            CORE TECH STACK &amp; TOOLING
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
          LANGUAGES · MERN · DEVOPS · AI APIS
        </span>
      </div>

      {/* Pyramidal / Structured Rows matching the uploaded reference photo */}
      <div className="flex flex-col items-center gap-5">
        {/* Row 1: Languages (C++, Java, JS, TS, HTML5, CSS3) */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <TechIconTile name="C++" bg="#00599C">
            <svg viewBox="0 0 64 64" className="h-9 w-9">
              <path
                d="M32 8L53 20v24L32 56 11 44V20z"
                fill="none"
                stroke="#fff"
                strokeOpacity="0.22"
                strokeWidth="2"
              />
              <text x="15" y="41" fill="#fff" fontSize="26" fontWeight="800" fontFamily="sans-serif">
                C
              </text>
              <text x="35" y="36" fill="#fff" fontSize="13" fontWeight="800" fontFamily="sans-serif">
                ++
              </text>
            </svg>
          </TechIconTile>

          <TechIconTile name="Java" bg="#1E202B">
            <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none">
              <path d="M26 42c-5 1-8 3-4 4 7 2 18 1 23-2 2-1-1-3-4-3" stroke="#E2E8F0" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M23 36c6 2 15 1 19-1" stroke="#E2E8F0" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M25 31c5 1 12 1 15-1" stroke="#E2E8F0" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M35 12c3 4-4 7-1 12M29 15c2 3-3 6 0 10" stroke="#F89820" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M43 29c4 0 6 4 2 7-2 1-4 1-4 1" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </TechIconTile>

          <TechIconTile name="JavaScript" bg="#F7DF1E">
            <span className="mt-3 ml-3 font-sans text-xl font-black tracking-tighter text-[#111]">
              JS
            </span>
          </TechIconTile>

          <TechIconTile name="TypeScript" bg="#3178C6">
            <span className="mt-3 ml-3 font-sans text-xl font-black tracking-tighter text-white">
              TS
            </span>
          </TechIconTile>

          <TechIconTile name="HTML5" bg="#E34F26">
            <svg viewBox="0 0 64 64" className="h-9 w-9">
              <path d="M14 10h36l-3.3 37.5L32 52l-14.7-4.5L14 10z" fill="#fff" fillOpacity="0.14" />
              <path d="M42 20H22l.8 8.5h17.8l-1.2 12.2-7.4 2.1-7.4-2.1-.5-5.2h5.2l.2 2.4 2.5.7 2.5-.7.5-4.7H18.4L17 15h26.5L42 20z" fill="#fff" />
            </svg>
          </TechIconTile>

          <TechIconTile name="CSS3" bg="#1572B6">
            <svg viewBox="0 0 64 64" className="h-9 w-9">
              <path d="M14 10h36l-3.3 37.5L32 52l-14.7-4.5L14 10z" fill="#fff" fillOpacity="0.14" />
              <path d="M20 17h24l-.9 5.5H25.2l.5 5h16.6l-1.5 14.5-8.8 2.6-8.8-2.6-.6-6h5.2l.3 2.7 3.9 1.1 3.9-1.1.5-5.6H21.2L20 17z" fill="#fff" />
            </svg>
          </TechIconTile>
        </div>

        {/* Row 2: Frontend (React, Redux, Tailwind CSS, Bootstrap) */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <TechIconTile name="React.js" bg="#161924">
            <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none">
              <circle cx="32" cy="32" r="4.5" fill="#61DAFB" />
              <ellipse cx="32" cy="32" rx="22" ry="8.5" stroke="#61DAFB" strokeWidth="2.4" />
              <ellipse cx="32" cy="32" rx="22" ry="8.5" stroke="#61DAFB" strokeWidth="2.4" transform="rotate(60 32 32)" />
              <ellipse cx="32" cy="32" rx="22" ry="8.5" stroke="#61DAFB" strokeWidth="2.4" transform="rotate(120 32 32)" />
            </svg>
          </TechIconTile>

          <TechIconTile name="Redux" bg="#764ABC">
            <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none">
              <path d="M40 42c6-3 10-10 7-17-2-5-7-8-12-8" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M24 42c-6-3-10-10-7-17 2-5 7-8 12-8" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M18 33c3 9 13 15 24 12" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="29" cy="17" r="3.2" fill="#fff" />
              <circle cx="43" cy="41" r="3.2" fill="#fff" />
              <circle cx="20" cy="40" r="3.2" fill="#fff" />
            </svg>
          </TechIconTile>

          <TechIconTile name="Tailwind" bg="#161924">
            <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none">
              <path
                d="M17 28c2.5-6 7.5-9 14.5-9 9.5 0 11 7 15.5 8 3 .7 5.5-.3 8-3-2.5 6-7.5 9-14.5 9-9.5 0-11-7-15.5-8-3-.7-5.5.3-8 3zm-8 14c2.5-6 7.5-9 14.5-9 9.5 0 11 7 15.5 8 3 .7 5.5-.3 8-3-2.5 6-7.5 9-14.5 9-9.5 0-11-7-15.5-8-3-.7-5.5.3-8 3z"
                fill="#38BDF8"
              />
            </svg>
          </TechIconTile>

          <TechIconTile name="Bootstrap" bg="#7952B3">
            <span className="font-sans text-2xl font-black text-white">B</span>
          </TechIconTile>
        </div>

        {/* Row 3: Backend & Databases (Node.js, Express, MongoDB, Redis, MySQL) */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <TechIconTile name="Node.js" bg="#1A1F29">
            <svg viewBox="0 0 64 64" className="h-9 w-9">
              <polygon
                points="32,8 52,20 52,44 32,56 12,44 12,20"
                fill="none"
                stroke="#68A063"
                strokeWidth="3.2"
              />
              <text x="20" y="38" fill="#68A063" fontSize="20" fontWeight="800" fontFamily="sans-serif">
                js
              </text>
            </svg>
          </TechIconTile>

          <TechIconTile name="Express.js" bg="#1D202A">
            <span className="font-sans text-2xl font-light tracking-tighter text-white">
              ex
            </span>
          </TechIconTile>

          <TechIconTile name="MongoDB" bg="#0D2F20">
            <svg viewBox="0 0 64 64" className="h-9 w-9">
              <path
                d="M32 10c0 0-12 13-12 25 0 9 7 15 11 17v4h2v-4c4-2 11-8 11-17 0-12-12-25-12-25z"
                fill="#00ED64"
              />
              <path d="M32 14v38" stroke="#0B3D24" strokeWidth="2" />
            </svg>
          </TechIconTile>

          <TechIconTile name="Redis" bg="#1D1924">
            <svg viewBox="0 0 64 64" className="h-9 w-9">
              <ellipse cx="32" cy="42" rx="18" ry="6" fill="#A41E11" />
              <ellipse cx="32" cy="34" rx="18" ry="6" fill="#DC382D" />
              <ellipse cx="32" cy="26" rx="18" ry="6" fill="#EF4444" />
              <circle cx="24" cy="25" r="2.2" fill="#fff" />
              <polygon points="36,22 40,26 33,27" fill="#fff" />
            </svg>
          </TechIconTile>

          <TechIconTile name="MySQL" bg="#102133">
            <span className="font-mono text-sm font-extrabold tracking-tight">
              <span className="text-[#4EA8DE]">My</span>
              <span className="text-[#F59E0B]">SQL</span>
            </span>
          </TechIconTile>
        </div>

        {/* Row 4: DevOps, Cloud & Tooling (Git, GitHub, VS Code, Postman, Docker, AWS EC2) */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <TechIconTile name="Git" bg="#F05032">
            <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none">
              <rect x="17" y="17" width="30" height="30" rx="4" transform="rotate(45 32 32)" fill="#fff" fillOpacity="0.18" />
              <circle cx="32" cy="21" r="4" fill="#fff" />
              <circle cx="32" cy="43" r="4" fill="#fff" />
              <circle cx="42" cy="31" r="4" fill="#fff" />
              <path d="M32 21v22M32 23l10 8" stroke="#fff" strokeWidth="3" />
            </svg>
          </TechIconTile>

          <TechIconTile name="GitHub" bg="#1A1D26">
            <svg viewBox="0 0 24 24" className="h-8 w-8 fill-white">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </TechIconTile>

          <TechIconTile name="VS Code" bg="#161C2B">
            <svg viewBox="0 0 64 64" className="h-8 w-8">
              <path d="M44 12l9 4v32l-9 4-20-16-8 6-4-3 8-7-8-7 4-3 8 6 20-16z" fill="#007ACC" />
              <path d="M44 18v28L28 32l16-14z" fill="#1F9CF0" />
            </svg>
          </TechIconTile>

          <TechIconTile name="Postman" bg="#FF6C37">
            <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none">
              <circle cx="32" cy="32" r="18" stroke="#fff" strokeWidth="2.5" strokeOpacity="0.35" />
              <path d="M22 40l18-18M36 22l4 0 0 4" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="24" cy="38" r="4" fill="#fff" />
            </svg>
          </TechIconTile>

          <TechIconTile name="Docker" bg="#2496ED">
            <svg viewBox="0 0 64 64" className="h-9 w-9" fill="#fff">
              <rect x="20" y="22" width="6" height="6" rx="1" />
              <rect x="28" y="22" width="6" height="6" rx="1" />
              <rect x="36" y="22" width="6" height="6" rx="1" />
              <rect x="28" y="14" width="6" height="6" rx="1" />
              <path d="M12 31h38c1 0 3 1 3 3 0 9-8 15-21 15-13 0-21-7-20-18z" />
            </svg>
          </TechIconTile>

          <TechIconTile name="AWS EC2" bg="#161D29">
            <div className="flex flex-col items-center">
              <span className="font-mono text-xs font-black text-white">aws</span>
              <svg viewBox="0 0 48 16" className="h-3 w-9" fill="none">
                <path d="M6 4c10 9 24 9 36 1" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" />
                <path d="M38 2l5 3-3 5" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </TechIconTile>
        </div>

        {/* Row 5: Branded AI & Platform Pills matching bottom of reference photo */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
          <span
            onMouseEnter={() => soundEngine.playHover()}
            className="inline-flex items-center gap-2 rounded bg-[#8B72D2] px-4 py-2 font-mono text-xs font-bold tracking-[0.18em] text-white shadow transition-transform hover:-translate-y-0.5"
          >
            <span>✦</span>
            <span>GEMINI API</span>
          </span>

          <span
            onMouseEnter={() => soundEngine.playHover()}
            className="inline-flex items-center gap-2 rounded border border-white/25 bg-[#040507] px-4 py-2 font-mono text-xs font-bold tracking-[0.18em] text-white shadow transition-transform hover:-translate-y-0.5"
          >
            <span>◈</span>
            <span>CURSOR</span>
          </span>

          <span
            onMouseEnter={() => soundEngine.playHover()}
            className="inline-flex items-center gap-2 rounded bg-[#D97757] px-4 py-2 font-mono text-xs font-bold tracking-[0.18em] text-white shadow transition-transform hover:-translate-y-0.5"
          >
            <span>✳</span>
            <span>CLAUDE</span>
          </span>

          <span
            onMouseEnter={() => soundEngine.playHover()}
            className="inline-flex items-center gap-2 rounded bg-[#56078C] px-4 py-2 font-mono text-xs font-bold tracking-[0.18em] text-white shadow transition-transform hover:-translate-y-0.5"
          >
            <span>JUDGE0 API</span>
          </span>

          <span
            onMouseEnter={() => soundEngine.playHover()}
            className="inline-flex items-center gap-2 rounded bg-[#0A2B5E] px-4 py-2 font-mono text-xs font-bold tracking-[0.18em] text-[#5EB0FF] shadow transition-transform hover:-translate-y-0.5"
          >
            <span>⚡</span>
            <span>RAZORPAY API</span>
          </span>

          <span
            onMouseEnter={() => soundEngine.playHover()}
            className="inline-flex items-center gap-2 rounded bg-[#B91C2E] px-4 py-2 font-mono text-xs font-bold tracking-[0.18em] text-white shadow transition-transform hover:-translate-y-0.5"
          >
            <span>MULTER</span>
          </span>
        </div>
      </div>

      {/* CS Fundamentals, Methodologies & Hosting strip from Updated Resume */}
      <div className="mt-8 border-t border-white/[0.08] pt-5">
        <p className="mb-3 text-center font-mono text-[10px] tracking-[0.22em] text-slate-500">
          CS FUNDAMENTALS · METHODOLOGIES · DEPLOYMENT
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {fundamentals.map((item) => (
            <span
              key={item}
              className="rounded border border-white/10 bg-[#0D1017] px-3 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#FF1E38]/60 hover:text-white"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
