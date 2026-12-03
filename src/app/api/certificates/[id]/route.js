import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Certificate from "@/models/Certificate";
import { getSessionAdmin } from "@/lib/auth";

export async function GET(_request, { params }) {
  await dbConnect();
  const certificate = await Certificate.findById(params.id).lean();
  if (!certificate) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ certificate });
}

export async function PUT(request, { params }) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    const body = await request.json();
    await dbConnect();
    const certificate = await Certificate.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });
    if (!certificate) return NextResponse.json({ error: "Not found." }, { status: 404 });
    return NextResponse.json({ certificate });
  } catch (err) {
    return NextResponse.json({ error: "Could not update certificate." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  await dbConnect();
  await Certificate.findByIdAndDelete(params.id);
  return NextResponse.json({ ok: true });
}
