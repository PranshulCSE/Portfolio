import mongoose from "mongoose";

const SkillGroupSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    items: [{ type: String }],
  },
  { _id: false }
);

const EducationSchema = new mongoose.Schema(
  {
    school: String,
    degree: String,
    score: String,
    duration: String,
  },
  { _id: false }
);

const ExperienceSchema = new mongoose.Schema(
  {
    company: String,
    role: String,
    location: String,
    duration: String,
    points: [{ type: String }],
  },
  { _id: false }
);

const ProfileSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    title: { type: String, default: "" },
    tagline: { type: String, default: "" },
    summary: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    avatarUrl: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    socials: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      leetcode: { type: String, default: "" },
      gfg: { type: String, default: "" },
    },
    stats: {
      problemsSolved: { type: String, default: "" },
      streak: { type: String, default: "" },
      certificates: { type: String, default: "" },
      mentored: { type: String, default: "" },
    },
    skills: [SkillGroupSchema],
    education: [EducationSchema],
    experience: [ExperienceSchema],
  },
  { timestamps: true }
);

export default mongoose.models.Profile || mongoose.model("Profile", ProfileSchema);
