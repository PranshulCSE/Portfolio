import { notFound } from "next/navigation";
import CertificateForm from "@/components/admin/CertificateForm";
import { dbConnect } from "@/lib/db";
import Certificate from "@/models/Certificate";

export const revalidate = 0;

async function getCertificate(id) {
  await dbConnect();
  const certificate = await Certificate.findById(id).lean();
  return certificate ? JSON.parse(JSON.stringify(certificate)) : null;
}

export default async function EditCertificatePage({ params }) {
  const certificate = await getCertificate(params.id);
  if (!certificate) notFound();

  return (
    <div>
      <p className="eyebrow">// admin.certificates.edit()</p>
      <h1 className="mt-2 font-mono text-2xl font-bold text-ink">Edit Certificate</h1>
      <div className="mt-8">
        <CertificateForm initialData={certificate} certificateId={params.id} />
      </div>
    </div>
  );
}
