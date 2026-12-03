import Link from "next/link";
import { dbConnect } from "@/lib/db";
import Project from "@/models/Project";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";

export const revalidate = 0;

async function getProjects() {
  await dbConnect();
  const projects = await Project.find({}).sort({ order: 1, createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(projects));
}

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">// admin.projects()</p>
          <h1 className="mt-2 font-mono text-2xl font-bold text-ink">Projects</h1>
        </div>
        <Link href="/admin/projects/new" className="btn-primary">
          → new_project()
        </Link>
      </div>

      <div className="mt-8 space-y-3">
        {projects.length === 0 && (
          <p className="font-mono text-sm text-muted">No projects yet.</p>
        )}
        {projects.map((p) => (
          <div
            key={p._id}
            className="panel flex flex-wrap items-center justify-between gap-4 p-4"
          >
            <div>
              <p className="font-mono text-sm font-semibold text-ink">
                {p.title}
                {p.featured && <span className="ml-2 tag !text-mint">featured</span>}
              </p>
              <p className="mt-1 text-xs text-muted">{p.role}</p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href={`/admin/projects/${p._id}/edit`}
                className="font-mono text-xs text-ink hover:text-mint"
              >
                edit()
              </Link>
              <ConfirmDeleteButton endpoint={`/api/projects/${p._id}`} itemLabel="project" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
