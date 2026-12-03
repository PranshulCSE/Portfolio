// Uploads public/Pranshul_ResumeNovember.pdf to Cloudinary and updates Profile.resumeUrl in MongoDB.
// Run with: node src/utils/upload-cv.mjs
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";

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

async function run() {
  const {
    MONGODB_URI,
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET,
  } = process.env;

  if (!MONGODB_URI) {
    console.error("MONGODB_URI missing in .env.local");
    process.exit(1);
  }
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    console.error("Cloudinary credentials missing in .env.local");
    process.exit(1);
  }

  const pdfPath = path.resolve(process.cwd(), "public/Pranshul_ResumeNovember.pdf");
  if (!fs.existsSync(pdfPath)) {
    console.error("Resume PDF not found at:", pdfPath);
    process.exit(1);
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });

  console.log("Uploading CV PDF to Cloudinary...");
  const uploaded = await cloudinary.uploader.upload(pdfPath, {
    folder: "portfolio/resume",
    resource_type: "auto",
    use_filename: true,
    unique_filename: true,
  });
  console.log("Uploaded CV URL:", uploaded.secure_url);

  await mongoose.connect(MONGODB_URI);
  const Profile =
    mongoose.models.Profile ||
    mongoose.model("Profile", new mongoose.Schema({}, { strict: false }));

  await Profile.findOneAndUpdate(
    {},
    { $set: { resumeUrl: uploaded.secure_url } },
    { upsert: true, new: true }
  );
  console.log("Updated Profile.resumeUrl in MongoDB.");
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
