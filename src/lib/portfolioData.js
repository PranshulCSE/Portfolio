import { dbConnect } from "@/lib/db";
import Profile from "@/models/Profile";
import Project from "@/models/Project";
import Certificate from "@/models/Certificate";

// Synced with Pranshul_ResumeNovember.pdf — used as fallback if DB is empty/offline
// and also merged smartly so updated resume projects/skills never go missing.
export const FALLBACK_PROFILE = {
  name: "Pranshul",
  title: "MERN Stack Developer",
  tagline:
    "MERN-Stack Developer & MCA student building AI-integrated full-stack applications, REST APIs, and scalable backend systems.",
  summary:
    "MERN-stack developer and MCA student with hands-on experience across three internships, building AI-integrated full-stack applications, REST APIs, and scalable backend systems. Solved 350+ DSA problems on LeetCode & GeeksforGeeks with a 100-day LeetCode streak; 2X consecutive MCA class topper skilled at shipping production-ready features with AI-assisted development.",
  email: "threjapranshul@gmail.com",
  phone: "+91 9992560407",
  location: "Delhi, India",
  avatarUrl: "",
  resumeUrl: "/Pranshul_ResumeNovember.pdf",
  socials: {
    github: "https://github.com/pranshulcse",
    linkedin: "https://linkedin.com/in/",
    leetcode: "https://leetcode.com/",
    gfg: "https://www.geeksforgeeks.org/user/",
  },
  stats: {
    problemsSolved: "350+",
    streak: "100-day streak",
    certificates: "30+",
    mentored: "140+ teams (490+)",
  },
  skills: [
    {
      category: "Languages",
      items: ["C++", "Java", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
    },
    {
      category: "Frontend & Web",
      items: ["React.js", "Redux", "Tailwind CSS", "Bootstrap", "Express.js", "Node.js", "REST APIs", "JWT", "Bcrypt"],
    },
    {
      category: "Databases & Caching",
      items: ["MongoDB", "MySQL", "Redis"],
    },
    {
      category: "DevOps & Cloud",
      items: ["Docker", "AWS EC2", "Git", "GitHub", "Vercel", "Netlify"],
    },
    {
      category: "AI & Platforms",
      items: ["Gemini API", "Cursor", "Claude", "Judge0 API", "Razorpay API", "Multer", "Postman", "VS Code"],
    },
    {
      category: "CS Fundamentals & Methodologies",
      items: ["Data Structures & Algorithms", "OOPS", "Operating Systems", "Computer Networks", "Time Complexity Analysis", "SDLC", "Agile"],
    },
  ],
  education: [
    {
      school: "Geeta University, Panipat, India",
      degree: "Master of Computer Applications (MCA) — CGPA: 9.20 (2X Class Topper)",
      score: "9.20 CGPA",
      duration: "Aug 2025 – May 2027",
    },
    {
      school: "Dyal Singh College, Karnal, India",
      degree: "Bachelor of Computer Applications (BCA) — CGPA: 7.5",
      score: "7.5 CGPA",
      duration: "Aug 2022 – May 2025",
    },
  ],
  experience: [
    {
      company: "SVS Techforge Pvt. Ltd.",
      role: "MERN Stack Intern, AI (Summer Internship)",
      location: "Delhi, India (On-site) | 45 Days",
      duration: "Jun 2026 – Jul 2026",
      points: [
        "Building GTECH Code, an AI-augmented MERN online judge platform using the Judge0 API for real-time, multi-language execution.",
        "Implementing AI-assisted backend workflows and JWT/Bcrypt authentication with Redis-backed caching for high-traffic endpoints.",
      ],
    },
    {
      company: "Codec Technologies",
      role: "MERN Stack Intern",
      location: "Remote",
      duration: "Mar 2026 – Apr 2026",
      points: [
        "Designed and built backend architectures and RESTful APIs for a private enterprise client, improving performance and security.",
        "Connected MongoDB data models with Node.js/Express.js services to power dynamic features on a live collaborative project.",
      ],
    },
    {
      company: "3 Skills Pvt. Ltd.",
      role: "Web Developer Intern",
      location: "Remote",
      duration: "Dec 2025 – Feb 2026",
      points: [
        "Architected and shipped 2 full-stack MERN applications end-to-end, from responsive front-end to server-side APIs.",
        "Managed version control with Git/GitHub across the team, keeping codebases clean and deployments conflict-free.",
      ],
    },
  ],
  achievements: [
    {
      tag: "COMPETITIVE PROGRAMMING",
      title: "350+ DSA Problems & 100-Day LeetCode Streak",
      detail: "Solved 350+ algorithmic problems on LeetCode & GeeksforGeeks and maintained a 100-day LeetCode streak.",
    },
    {
      tag: "ACADEMICS // MCA",
      title: "2X Consecutive Class Topper (9.20 CGPA)",
      detail: "Ranked top of the MCA cohort twice consecutively at Geeta University; appointed Class Representative (CR).",
    },
    {
      tag: "LEADERSHIP // NEXHACK 2.0",
      title: "Head of Core Operations — National Hackathon",
      detail: "Led core operations for NexHack 2.0, a national-level hackathon at Geeta University.",
    },
    {
      tag: "MENTORSHIP // HACK FORGE 2.0",
      title: "Mentored 140+ Teams (490+ Participants)",
      detail: "Guided engineering teams on full-stack architecture, API integration, and rapid prototyping.",
    },
  ],
};

export const FALLBACK_PROJECTS = [
  {
    _id: "fallback-1",
    title: "GTECH Code",
    role: "Backend & Platform Developer",
    description:
      "A LeetCode-style competitive coding platform (in progress) with real-time, multi-language code execution via Judge0 API and Redis-backed submission caching.",
    highlights: [
      "Real-time, multi-language code execution via Judge0 API.",
      "Built secure JWT/Bcrypt authentication with Redis-backed session caching to optimize submission & polling.",
      "Designed MongoDB/Mongoose schemas and Express.js/Node.js backend for scalable problem evaluation.",
    ],
    techStack: ["MERN Stack", "Redis", "JWT", "Bcrypt", "Judge0 API", "AI"],
    imageUrl: "",
    githubUrl: "https://github.com/pranshulcse/gtech-code",
    liveUrl: "",
    featured: true,
    status: "in-progress",
    order: 1,
  },
  {
    _id: "fallback-2",
    title: "Kaizen",
    role: "AI-Based Resume Optimizer",
    description:
      "An AI-powered resume optimizer built on the MERN stack that parses uploaded PDF resumes with Multer and generates targeted improvement feedback via the Gemini API.",
    highlights: [
      "Built an AI-powered resume optimizer analyzing uploaded resumes via Gemini API.",
      "Implemented resume file uploads with Multer on an Express.js/Node.js backend paired with a React.js UI.",
    ],
    techStack: ["MERN Stack", "Gemini API", "Multer", "React.js", "Express.js"],
    imageUrl: "",
    githubUrl: "",
    liveUrl: "",
    featured: true,
    status: "completed",
    order: 2,
  },
  {
    _id: "fallback-3",
    title: "SAJSSM Official Website",
    role: "Media Coordinator & Developer",
    description:
      "Built and maintained the official society website on the MERN stack, boosting engagement 35% and cutting manual admin workload by 50%.",
    highlights: [
      "Boosted user engagement 35% via responsive UI and streamlined navigation.",
      "Automated 5+ manual organizational processes with custom backend workflows (-50% workload).",
      "Owned 100% of deployments and shipped 15+ feature updates.",
    ],
    techStack: ["MERN Stack", "Node.js", "MongoDB", "GitHub"],
    imageUrl: "",
    githubUrl: "",
    liveUrl: "",
    featured: true,
    status: "completed",
    order: 3,
  },
  {
    _id: "fallback-4",
    title: "E-Commerce Platform",
    role: "Full-Stack Developer",
    description:
      "A scalable e-commerce application with dynamic rendering, responsive UI, REST APIs for complex business logic, and Razorpay payment integration.",
    highlights: [
      "Scalable e-commerce app with dynamic rendering and robust REST APIs.",
      "Integrated Razorpay payment gateway to process customer transactions securely.",
    ],
    techStack: ["React.js", "Express.js", "MongoDB", "Razorpay"],
    imageUrl: "",
    githubUrl: "",
    liveUrl: "",
    featured: true,
    status: "completed",
    order: 4,
  },
];

export const FALLBACK_CERTIFICATES = [
  {
    _id: "cert-1",
    title: "Networking & Security Fundamentals",
    issuer: "Cisco",
    issueDate: "2025",
    credentialUrl: "",
    imageUrl: "",
    order: 1,
  },
  {
    _id: "cert-2",
    title: "Cybersecurity Essentials",
    issuer: "Security Blue Team",
    issueDate: "2025",
    credentialUrl: "",
    imageUrl: "",
    order: 2,
  },
  {
    _id: "cert-3",
    title: "Node.js Certification",
    issuer: "Simplilearn",
    issueDate: "2025",
    credentialUrl: "",
    imageUrl: "",
    order: 3,
  },
];

export async function getPortfolioData() {
  try {
    await dbConnect();
    const [profileDoc, projectDocs, certDocs] = await Promise.all([
      Profile.findOne({}).lean(),
      Project.find({}).sort({ order: 1, createdAt: -1 }).lean(),
      Certificate.find({}).sort({ order: 1, createdAt: -1 }).lean(),
    ]);

    const rawProfile = profileDoc
      ? JSON.parse(JSON.stringify(profileDoc))
      : FALLBACK_PROFILE;

    // Ensure resume PDF & latest fallback achievements exist if admin hasn't overridden them
    const profile = {
      ...FALLBACK_PROFILE,
      ...rawProfile,
      resumeUrl: rawProfile.resumeUrl || FALLBACK_PROFILE.resumeUrl,
      achievements: rawProfile.achievements?.length
        ? rawProfile.achievements
        : FALLBACK_PROFILE.achievements,
      stats: {
        ...FALLBACK_PROFILE.stats,
        ...(rawProfile.stats || {}),
      },
      socials: {
        ...FALLBACK_PROFILE.socials,
        ...(rawProfile.socials || {}),
      },
    };

    const dbProjects =
      projectDocs && projectDocs.length > 0
        ? JSON.parse(JSON.stringify(projectDocs))
        : FALLBACK_PROJECTS;

    // Include newly added resume project (Kaizen) if DB still has only older entries
    const hasKaizen = dbProjects.some((p) =>
      p.title?.toLowerCase().includes("kaizen")
    );
    const kaizenFallback = FALLBACK_PROJECTS.find((p) => p.title === "Kaizen");
    const projects =
      !hasKaizen && kaizenFallback
        ? [dbProjects[0], kaizenFallback, ...dbProjects.slice(1)]
        : dbProjects;
    const certificates =
      certDocs && certDocs.length > 0
        ? JSON.parse(JSON.stringify(certDocs))
        : FALLBACK_CERTIFICATES;

    return {
      profile,
      projects,
      certificates,
      certCount: certDocs?.length || FALLBACK_CERTIFICATES.length,
    };
  } catch {
    return {
      profile: FALLBACK_PROFILE,
      projects: FALLBACK_PROJECTS,
      certificates: FALLBACK_CERTIFICATES,
      certCount: FALLBACK_CERTIFICATES.length,
    };
  }
}
