// One-time / repeatable seed script.
// Run with: npm run seed
// Requires MONGODB_URI, ADMIN_USERNAME, ADMIN_PASSWORD in your .env.local
// (loaded below via a tiny hand-rolled .env reader so no extra dependency is needed).

import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf-8").split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvLocal();

const AdminSchema = new mongoose.Schema(
  { username: String, passwordHash: String },
  { timestamps: true }
);
const ProfileSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
const ProjectSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
const CertificateSchema = new mongoose.Schema({}, { strict: false, timestamps: true });

const Admin = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);
const Profile = mongoose.models.Profile || mongoose.model("Profile", ProfileSchema);
const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
const Certificate =
  mongoose.models.Certificate || mongoose.model("Certificate", CertificateSchema);

const profileData = {
  name: "Pranshul",
  title: "MERN Stack Developer",
  tagline:
    "MERN-Stack Developer & MCA student building AI-integrated full-stack applications, REST APIs, and scalable backend systems.",
  summary:
    "MERN-stack developer and MCA student with hands-on experience across three internships, building AI-integrated full-stack applications, REST APIs, and scalable backend systems. Solved 350+ DSA problems on LeetCode & GeeksforGeeks with a 100-day LeetCode streak; 2X consecutive MCA class topper skilled at using AI-assisted development to ship production-ready features faster.",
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
      category: "Web Development",
      items: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux", "Tailwind CSS", "Bootstrap", "REST APIs", "JWT", "Bcrypt"],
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
      category: "CS Fundamentals & Methodologies",
      items: ["Data Structures & Algorithms", "OOPS", "Operating Systems", "Computer Networks", "Time Complexity Analysis", "SDLC", "Agile"],
    },
    {
      category: "Tools & Platforms",
      items: [
        "VS Code",
        "Cursor",
        "Claude (AI-Assisted Dev)",
        "Gemini API",
        "Postman",
        "Judge0 API",
        "Razorpay API",
        "Multer",
      ],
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
};

const projectsData = [
  {
    title: "GTECH Code",
    role: "Backend & Platform Developer",
    description:
      "A LeetCode-style competitive coding platform (in progress) with real-time, multi-language code execution via the Judge0 API.",
    highlights: [
      "Developing a LeetCode-style competitive coding platform with real-time, multi-language code execution via Judge0.",
      "Built secure JWT/Bcrypt authentication with Redis-backed session caching to optimize the submission and polling pipeline.",
      "Designed MongoDB/Mongoose schemas and an Express.js/Node.js backend to support scalable problem submissions and evaluation.",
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
    title: "Kaizen",
    role: "AI-Based Resume Optimizer",
    description:
      "Built an AI-powered resume optimizer that analyzes uploaded resumes and generates improvement suggestions using the Gemini API.",
    highlights: [
      "Built an AI-powered resume optimizer that analyzes uploaded resumes and generates improvement suggestions using the Gemini API.",
      "Implemented resume file uploads with Multer on an Express.js/Node.js backend, paired with a React.js interface for AI feedback.",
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
    title: "SAJSSM Official Website",
    role: "Media Coordinator & Developer",
    description:
      "The official society website, built and maintained with the MERN stack, boosting engagement 35% and automating 5+ workflows.",
    highlights: [
      "Built and maintained the official society website on the MERN stack, boosting user engagement 35% via a responsive UI and navigation.",
      "Automated 5+ manual organizational processes with a custom backend workflow, cutting administrative workload 50%.",
      "Owned 100% of site deployments and shipped 15+ feature updates supporting community service operations.",
    ],
    techStack: ["MERN Stack", "GitHub"],
    imageUrl: "",
    githubUrl: "",
    liveUrl: "",
    featured: true,
    status: "completed",
    order: 3,
  },
  {
    title: "E-Commerce Platform",
    role: "Full-Stack Developer",
    description:
      "A scalable e-commerce application with dynamic rendering, responsive UI, REST APIs, and integrated Razorpay payments.",
    highlights: [
      "Built a scalable e-commerce application with dynamic rendering, a responsive UI, and REST APIs for complex backend business logic.",
      "Integrated the Razorpay payment gateway to process customer transactions securely and reliably.",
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

const certificatesData = [
  {
    title: "Networking & Security Fundamentals",
    issuer: "Cisco",
    issueDate: "2025",
    credentialUrl: "",
    imageUrl: "",
    order: 1,
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "Security Blue Team",
    issueDate: "2025",
    credentialUrl: "",
    imageUrl: "",
    order: 2,
  },
  {
    title: "Node.js Certification",
    issuer: "Simplilearn",
    issueDate: "2025",
    credentialUrl: "",
    imageUrl: "",
    order: 3,
  },
];

async function run() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI is missing. Add it to .env.local first.");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB.");

  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD || "changeme123";
  const passwordHash = await bcrypt.hash(password, 10);
  await Admin.findOneAndUpdate(
    { username },
    { username, passwordHash },
    { upsert: true, new: true }
  );
  console.log(`Admin user ready: ${username}`);

  await Profile.findOneAndUpdate({}, profileData, {
    upsert: true,
    new: true,
    setDefaultsOnInsert: true,
  });
  console.log("Profile seeded.");

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(projectsData);
    console.log(`Seeded ${projectsData.length} projects.`);
  } else {
    console.log("Projects already exist — skipping.");
  }

  const certCount = await Certificate.countDocuments();
  if (certCount === 0) {
    await Certificate.insertMany(certificatesData);
    console.log(`Seeded ${certificatesData.length} certificates.`);
  } else {
    console.log("Certificates already exist — skipping.");
  }

  await mongoose.disconnect();
  console.log("Done.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
