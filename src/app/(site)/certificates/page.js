import CertificateCard from "@/components/CertificateCard";
import ScrambleText from "@/components/cyber/ScrambleText";
import { getPortfolioData } from "@/lib/portfolioData";

export const revalidate = 0;
export const metadata = {
  title: "Certificates",
  description:
    "Verified certifications and technical credentials earned by Pranshul Threja across networking, cybersecurity, and Node.js.",
  alternates: { canonical: "/certificates" },
};

export default async function CertificatesPage() {
  const { certificates } = await getPortfolioData();

  return (
    <section className="cyber-grid-bg min-h-screen border-b border-white/[0.08] bg-[#050506] pb-24 pt-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className="mb-12 border-b border-white/[0.08] pb-8">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF1E38]">
            // CERTIFICATES.LOG
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl">
            <ScrambleText text="CERTIFICATIONS" />
          </h1>
          <p className="mt-3 max-w-2xl text-justify font-sans text-sm text-slate-400 sm:text-base">
            A curated collection from 30+ verified credentials across Cisco, Security Blue Team, and Simplilearn Node.js — preview or download any uploaded certificate PDF directly.
          </p>
        </div>

        {certificates.length === 0 ? (
          <p className="font-mono text-sm text-slate-400">
            No certificates listed yet — add some from /admin.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c) => (
              <CertificateCard key={c._id} cert={c} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
