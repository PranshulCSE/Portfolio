import Image from "next/image";

export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-white/[0.1] bg-[#0A0A0E] transition-all duration-300 hover:border-[#FF1E38]/65 hover:bg-[#11090C]">
      <div className="flex items-center gap-2 border-b border-white/[0.08] bg-[#060609] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF1E38]" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-2 truncate font-mono text-xs text-slate-400">
          {project.title.toLowerCase().replace(/\s+/g, "-")}.sys
        </span>
        {project.status === "in-progress" && (
          <span className="ml-auto rounded border border-[#FF1E38]/40 bg-[#FF1E38]/12 px-2 py-0.5 font-mono text-[10px] text-[#FF5C70]">
            in progress
          </span>
        )}
      </div>

      {project.imageUrl && (
        <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.08] bg-[#040406]">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 95vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold text-white">{project.title}</h3>
        {project.role && (
          <p className="mt-1 font-mono text-xs text-[#FF3B52]">{project.role}</p>
        )}
        <p className="mt-3 text-justify text-sm leading-relaxed text-slate-400">{project.description}</p>

        {project.highlights?.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {project.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="flex gap-2 text-justify text-xs text-slate-400">
                <span className="mt-0.5 text-[#FF1E38]">›</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {project.techStack?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="rounded border border-white/10 bg-[#050507] px-2 py-0.5 font-mono text-[10px] text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex gap-4 pt-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-slate-200 underline decoration-white/20 underline-offset-4 hover:text-[#FF3B52] hover:decoration-[#FF1E38]"
            >
              source →
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[#FF475E] underline decoration-[#FF1E38]/40 underline-offset-4 hover:text-white"
            >
              live →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
