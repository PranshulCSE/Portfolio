import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Profile from "@/models/Profile";
import { getSessionAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  await dbConnect();
  const profile = await Profile.findOne({}).lean();
  return NextResponse.json({ profile });
}

export async function PUT(request) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    const body = await request.json();
    await dbConnect();
    const profile = await Profile.findOneAndUpdate({}, body, {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    });
    return NextResponse.json({ profile });
  } catch (err) {
    return NextResponse.json({ error: "Could not update profile." }, { status: 500 });
  }
}
