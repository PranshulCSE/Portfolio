import Link from "next/link";
import { dbConnect } from "@/lib/db";
import Project from "@/models/Project";
import Certificate from "@/models/Certificate";
import ContactMessage from "@/models/ContactMessage";

export const revalidate = 0;

async function getStats() {
  await dbConnect();
  const [projectCount, certificateCount, messageCount, unreadCount] = await Promise.all([
    Project.countDocuments(),
    Certificate.countDocuments(),
    ContactMessage.countDocuments(),
    ContactMessage.countDocuments({ read: false }),
  ]);
  return { projectCount, certificateCount, messageCount, unreadCount };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const cards = [
    { label: "Projects", value: stats.projectCount, href: "/admin/projects" },
    { label: "Certificates", value: stats.certificateCount, href: "/admin/certificates" },
    { label: "Messages", value: stats.messageCount, href: "/admin/messages" },
    { label: "Unread messages", value: stats.unreadCount, href: "/admin/messages" },
  ];

  return (
    <div>
      <p className="eyebrow">// admin.dashboard()</p>
      <h1 className="mt-2 font-mono text-2xl font-bold text-ink">Dashboard</h1>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="panel p-5 transition-colors hover:border-mint/40">
            <p className="font-mono text-3xl font-bold text-mint">{c.value}</p>
            <p className="mt-1 text-xs text-muted">{c.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/admin/projects/new" className="btn-primary">
          → new_project()
        </Link>
        <Link href="/admin/certificates/new" className="btn-primary">
          → new_certificate()
        </Link>
        <Link href="/admin/profile" className="btn-ghost">
          edit_profile()
        </Link>
      </div>
    </div>
  );
}
