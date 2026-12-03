import ContactForm from "@/components/ContactForm";
import ScrambleText from "@/components/cyber/ScrambleText";
import { getPortfolioData } from "@/lib/portfolioData";

export const revalidate = 0;
export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Pranshul Threja for SDE internships, full-stack MERN roles, or software collaborations.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { profile } = await getPortfolioData();

  return (
    <section className="cyber-grid-bg min-h-screen border-b border-white/[0.08] bg-[#050506] pb-24 pt-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className="mb-12 border-b border-white/[0.08] pb-8">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF1E38]">
            // CONTACT.SEND()
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl">
            <ScrambleText text="GET IN TOUCH" />
          </h1>
          <p className="mt-3 max-w-2xl text-justify font-sans text-sm text-slate-400 sm:text-base">
            Open to internships and full-stack roles — happy to talk about projects, AI systems, or collaborations.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {profile?.email && (
              <div className="rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-6">
                <p className="label-field">email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-sm text-white transition-colors hover:text-[#FF3B52]"
                >
                  {profile.email}
                </a>
              </div>
            )}
            {profile?.phone && (
              <div className="rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-6">
                <p className="label-field">phone</p>
                <p className="font-mono text-sm text-white">{profile.phone}</p>
              </div>
            )}
            {profile?.location && (
              <div className="rounded-sm border border-white/[0.1] bg-[#0A0A0E] p-6">
                <p className="label-field">location</p>
                <p className="font-mono text-sm text-white">{profile.location}</p>
              </div>
            )}
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
