import ProjectForm from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <div>
      <p className="eyebrow">// admin.projects.new()</p>
      <h1 className="mt-2 font-mono text-2xl font-bold text-ink">New Project</h1>
      <div className="mt-8">
        <ProjectForm />
      </div>
    </div>
  );
}
