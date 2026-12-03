import CertificateForm from "@/components/admin/CertificateForm";

export default function NewCertificatePage() {
  return (
    <div>
      <p className="eyebrow">// admin.certificates.new()</p>
      <h1 className="mt-2 font-mono text-2xl font-bold text-ink">New Certificate</h1>
      <div className="mt-8">
        <CertificateForm />
      </div>
    </div>
  );
}
