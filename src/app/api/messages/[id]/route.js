import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import ContactMessage from "@/models/ContactMessage";
import { getSessionAdmin } from "@/lib/auth";

export async function PATCH(request, { params }) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const body = await request.json();
  await dbConnect();
  const message = await ContactMessage.findByIdAndUpdate(
    params.id,
    { read: Boolean(body.read) },
    { new: true }
  );
  if (!message) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ message });
}

export async function DELETE(_request, { params }) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  await dbConnect();
  await ContactMessage.findByIdAndDelete(params.id);
  return NextResponse.json({ ok: true });
}
