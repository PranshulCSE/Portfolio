import SiteShell from "@/components/cyber/SiteShell";
import { getPortfolioData } from "@/lib/portfolioData";

export const revalidate = 0;

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pranshul Threja",
  jobTitle: "MERN Stack Developer",
  description:
    "Aspiring SDE, MERN Stack Developer, and MCA student building scalable software.",
  url: "https://pranshulthreja.tech/",
  image: "https://pranshulthreja.tech/images/Portrait2.png",
  email: "threjapranshul@gmail.com",
  telephone: "+919992560407",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karnal",
    addressRegion: "Haryana",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/PranshulCSE",
    "https://www.linkedin.com/in/pranshul-threja-4a278237a",
    "https://leetcode.com/Pranshul_Threja",
  ],
};

export default async function SiteLayout({ children }) {
  const { profile } = await getPortfolioData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
      />
      <SiteShell profile={profile}>{children}</SiteShell>
    </>
  );
}
