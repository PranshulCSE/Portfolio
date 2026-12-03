import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const rawIp = forwarded ? forwarded.split(",")[0].trim() : realIp || "127.0.0.1";
  const ip = rawIp === "::1" ? "127.0.0.1" : rawIp;

  const city = request.headers.get("x-vercel-ip-city") || "";
  const country = request.headers.get("x-vercel-ip-country") || "";
  const location = city && country ? `${decodeURIComponent(city)}, ${country}`.toUpperCase() : "";

  return NextResponse.json({
    ip,
    location,
    node: "PRANSHUL-EDGE-01",
  });
}
