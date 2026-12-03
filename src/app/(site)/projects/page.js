import ProjectCard from "@/components/ProjectCard";
import ScrambleText from "@/components/cyber/ScrambleText";
import { getPortfolioData } from "@/lib/portfolioData";

export const revalidate = 0;
export const metadata = {
  title: "Projects",
  description:
    "Full-stack MERN and AI-integrated projects built by Pranshul Threja, including GTECH Code, Kaizen, and production web systems.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const { projects } = await getPortfolioData();

  return (
    <section className="cyber-grid-bg min-h-screen border-b border-white/[0.08] bg-[#050506] pb-24 pt-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className="mb-12 border-b border-white/[0.08] pb-8">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF1E38]">
            // PROJECTS.JSON
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl">
            <ScrambleText text="ALL PROJECTS" />
          </h1>
          <p className="mt-3 max-w-2xl text-justify font-sans text-sm text-slate-400 sm:text-base">
            A running log of full-stack products shipped and autonomous pipelines currently in progress.
          </p>
        </div>

        {projects.length === 0 ? (
          <p className="font-mono text-sm text-slate-400">
            No projects yet — check back soon, or add some from /admin.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p._id} project={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
