import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Project from "@/models/Project";
import { getSessionAdmin } from "@/lib/auth";

export async function GET(_request, { params }) {
  await dbConnect();
  const project = await Project.findById(params.id).lean();
  if (!project) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ project });
}

export async function PUT(request, { params }) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    const body = await request.json();
    await dbConnect();
    const project = await Project.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });
    if (!project) return NextResponse.json({ error: "Not found." }, { status: 404 });
    return NextResponse.json({ project });
  } catch (err) {
    return NextResponse.json({ error: "Could not update project." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  await dbConnect();
  await Project.findByIdAndDelete(params.id);
  return NextResponse.json({ ok: true });
}
