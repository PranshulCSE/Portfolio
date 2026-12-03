import HeroSection from "@/components/cyber/HeroSection";
import ManifestoSection from "@/components/cyber/ManifestoSection";
import SkillsArsenal from "@/components/cyber/SkillsArsenal";
import BuildsSection from "@/components/cyber/BuildsSection";
import GitGraphSection from "@/components/cyber/GitGraphSection";
import ThoughtsSection from "@/components/cyber/ThoughtsSection";
import { getPortfolioData } from "@/lib/portfolioData";

export const revalidate = 0;

export const metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const { profile, projects, certificates, certCount } = await getPortfolioData();

  return (
    <>
      <HeroSection profile={profile} />
      <ManifestoSection profile={profile} certCount={certCount} />
      <SkillsArsenal profile={profile} />
      <BuildsSection projects={projects} />
      <GitGraphSection profile={profile} />
      <ThoughtsSection certificates={certificates} certCount={certCount} />
    </>
  );
}
