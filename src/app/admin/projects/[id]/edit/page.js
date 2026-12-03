import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import { dbConnect } from "@/lib/db";
import Project from "@/models/Project";

export const revalidate = 0;

async function getProject(id) {
  await dbConnect();
  const project = await Project.findById(id).lean();
  return project ? JSON.parse(JSON.stringify(project)) : null;
}

export default async function EditProjectPage({ params }) {
  const project = await getProject(params.id);
  if (!project) notFound();

  return (
    <div>
      <p className="eyebrow">// admin.projects.edit()</p>
      <h1 className="mt-2 font-mono text-2xl font-bold text-ink">Edit Project</h1>
      <div className="mt-8">
        <ProjectForm initialData={project} projectId={params.id} />
      </div>
    </div>
  );
}
