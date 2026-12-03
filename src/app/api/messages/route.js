import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import ContactMessage from "@/models/ContactMessage";
import { getSessionAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  await dbConnect();
  const messages = await ContactMessage.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ messages });
}
