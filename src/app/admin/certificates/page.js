import Link from "next/link";
import { dbConnect } from "@/lib/db";
import Certificate from "@/models/Certificate";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";

export const revalidate = 0;

async function getCertificates() {
  await dbConnect();
  const certificates = await Certificate.find({}).sort({ order: 1, createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(certificates));
}

export default async function AdminCertificatesPage() {
  const certificates = await getCertificates();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">// admin.certificates()</p>
          <h1 className="mt-2 font-mono text-2xl font-bold text-ink">Certificates</h1>
        </div>
        <Link href="/admin/certificates/new" className="btn-primary">
          → new_certificate()
        </Link>
      </div>

      <div className="mt-8 space-y-3">
        {certificates.length === 0 && (
          <p className="font-mono text-sm text-muted">No certificates yet.</p>
        )}
        {certificates.map((c) => (
          <div
            key={c._id}
            className="panel flex flex-wrap items-center justify-between gap-4 p-4"
          >
            <div>
              <p className="font-mono text-sm font-semibold text-ink">
                {c.title}
                {c.pdfUrl && <span className="ml-2 tag !text-mint">pdf</span>}
              </p>
              <p className="mt-1 text-xs text-muted">{c.issuer}</p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href={`/admin/certificates/${c._id}/edit`}
                className="font-mono text-xs text-ink hover:text-mint"
              >
                edit()
              </Link>
              <ConfirmDeleteButton
                endpoint={`/api/certificates/${c._id}`}
                itemLabel="certificate"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
