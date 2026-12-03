import ScrambleText from "@/components/cyber/ScrambleText";
import TechIconsGrid from "@/components/cyber/TechIconsGrid";
import SkillPill from "@/components/SkillPill";
import { getPortfolioData } from "@/lib/portfolioData";

export const revalidate = 0;
export const metadata = {
  title: "Skills & Education",
  description:
    "Technical stack, MERN expertise, AI APIs, DevOps tools, and academic credentials of Pranshul Threja.",
  alternates: { canonical: "/skills" },
};

export default async function SkillsPage() {
  const { profile } = await getPortfolioData();
  const skillGroups = profile?.skills || [];
  const education = profile?.education || [];
  const allSkillItems = skillGroups.flatMap((g) => g.items || []);

  return (
    <section className="cyber-grid-bg min-h-screen border-b border-white/[0.08] bg-[#050506] pb-24 pt-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className="mb-12 border-b border-white/[0.08] pb-8">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF1E38]">
            // STACK.CONFIG
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl">
            <ScrambleText text="SKILLS & EDUCATION" />
          </h1>
          <p className="mt-3 max-w-2xl text-justify font-sans text-sm text-slate-400 sm:text-base">
            Languages, MERN stack, DevOps, AI APIs, CS fundamentals, and academic credentials.
          </p>
        </div>

        <div className="mb-12">
          <TechIconsGrid extraSkills={allSkillItems} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group, idx) => (
            <div
              key={group.category}
              className="rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-6 transition-colors hover:border-[#FF1E38]/55"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <h2 className="font-mono text-sm font-bold tracking-wider text-[#FF3B52]">
                  {group.category.toUpperCase()}
                </h2>
                <span className="font-mono text-[10px] text-slate-500">
                  MODULE // {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <SkillPill key={item} label={item} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {education.length > 0 && (
          <div className="mt-20">
            <div className="mb-8 border-b border-white/[0.08] pb-5">
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF1E38]">
                // EDUCATION.LOG
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white">
                <ScrambleText text="ACADEMIC TRACK" />
              </h2>
            </div>

            <div className="space-y-4">
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between gap-3 rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-6 transition-colors hover:border-[#FF1E38]/55 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{edu.school}</h3>
                    <p className="mt-1 font-sans text-sm text-slate-400">{edu.degree}</p>
                  </div>
                  <span className="w-fit whitespace-nowrap rounded border border-[#FF1E38]/40 bg-[#FF1E38]/12 px-3 py-1 font-mono text-xs text-[#FF5C70]">
                    {edu.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
