import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Certificate from "@/models/Certificate";
import { getSessionAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  await dbConnect();
  const certificates = await Certificate.find({}).sort({ order: 1, createdAt: -1 }).lean();
  return NextResponse.json({ certificates });
}

export async function POST(request) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    const body = await request.json();
    if (!body.title) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }
    await dbConnect();
    const certificate = await Certificate.create(body);
    return NextResponse.json({ certificate }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Could not create certificate." }, { status: 500 });
  }
}
