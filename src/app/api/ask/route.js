import { NextResponse } from "next/server";
import { getPortfolioData } from "@/lib/portfolioData";

export const dynamic = "force-dynamic";

function buildPortfolioAnswer(question, data) {
  const q = (question || "").toLowerCase().trim();
  const { profile, projects, certificates } = data;
  const name = profile?.name || "Pranshul";

  if (!q) {
    return `Ask me anything about ${name}'s tech stack, projects (GTECH Code, Kaizen), internships, DSA stats, or achievements!`;
  }

  // Projects query
  if (
    q.includes("project") ||
    q.includes("build") ||
    q.includes("gtech") ||
    q.includes("kaizen") ||
    q.includes("sajssm") ||
    q.includes("ecommerce") ||
    q.includes("e-commerce")
  ) {
    const specific = projects.find((p) => q.includes(p.title.toLowerCase().split(" ")[0]));
    if (specific) {
      const stack = (specific.techStack || []).join(", ");
      const highlights = (specific.highlights || []).slice(0, 2).join(" ");
      return `${specific.title} (${specific.role || "Developer"} — ${specific.status}): ${specific.description} Tech stack: ${stack}. ${highlights}`;
    }
    const list = projects
      .slice(0, 5)
      .map((p) => `• ${p.title} [${p.status}]: ${p.description}`)
      .join("\n");
    return `${name} has ${projects.length} featured builds:\n${list}`;
  }

  // Skills / Tech stack query
  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("language") ||
    q.includes("mern") ||
    q.includes("redis") ||
    q.includes("docker") ||
    q.includes("aws") ||
    q.includes("ai")
  ) {
    const formatted = (profile?.skills || [])
      .map((g) => `• ${g.category}: ${(g.items || []).join(", ")}`)
      .join("\n");
    return `${name}'s complete technical stack:\n${formatted}`;
  }

  // Experience / Internships query
  if (
    q.includes("exp") ||
    q.includes("intern") ||
    q.includes("work") ||
    q.includes("company") ||
    q.includes("svs") ||
    q.includes("codec")
  ) {
    const expList = (profile?.experience || [])
      .map((e) => `• ${e.role} @ ${e.company} (${e.duration}): ${(e.points || [])[0] || ""}`)
      .join("\n");
    return `${name}'s engineering internships:\n${expList}`;
  }

  // Education / MCA / BCA query
  if (q.includes("edu") || q.includes("college") || q.includes("degree") || q.includes("mca") || q.includes("bca") || q.includes("cgpa")) {
    const eduList = (profile?.education || [])
      .map((e) => `• ${e.degree} — ${e.school} (${e.duration})`)
      .join("\n");
    return `${name}'s academic background:\n${eduList}`;
  }

  // DSA / Achievements / Leadership / Certs
  if (
    q.includes("dsa") ||
    q.includes("leetcode") ||
    q.includes("stat") ||
    q.includes("cert") ||
    q.includes("mentor") ||
    q.includes("achiev") ||
    q.includes("topper") ||
    q.includes("nexhack") ||
    q.includes("leader")
  ) {
    const ach = (profile?.achievements || [])
      .map((a) => `• ${a.title}: ${a.detail}`)
      .join("\n");
    return `${name}'s track record (${profile?.stats?.problemsSolved || "350+"} DSA, ${profile?.stats?.streak || "100-day streak"}, ${certificates.length || 30}+ certs):\n${ach}`;
  }

  // Contact / Hire / Resume
  if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("phone") || q.includes("resume") || q.includes("cv") || q.includes("location")) {
    return `You can reach ${name} (${profile?.location || "Delhi, India"}) at ${profile?.email || "threjapranshul@gmail.com"}${profile?.phone ? ` or ${profile.phone}` : ""}, download his CV from the footer, or use the "SHOOT A MESSAGE" modal!`;
  }

  return `${name} is a ${profile?.title || "MERN Stack Developer"} & MCA student (9.20 CGPA, 2X Class Topper) based in ${profile?.location || "Delhi, India"}. Ask about his projects (GTECH Code, Kaizen), skills (MERN, Docker, AWS, Gemini API), internships, or contact info!`;
}

export async function POST(request) {
  try {
    const { question } = await request.json();
    const data = await getPortfolioData();
    const answer = buildPortfolioAnswer(question, data);
    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json(
      { answer: "System busy — please use the Contact page or try asking again." },
      { status: 500 }
    );
  }
}
