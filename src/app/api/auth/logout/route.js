import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, cookieOptions } from "@/lib/auth";

export async function POST(request) {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    ...cookieOptions(request),
    maxAge: 0,
  });
  return res;
}
