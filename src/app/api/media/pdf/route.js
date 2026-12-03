import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { getSignedCloudinaryDownloadUrl } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

function sanitizeFilename(raw, fallback = "document.pdf") {
  const cleaned = String(raw || fallback)
    .replace(/[^a-zA-Z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!cleaned) return fallback;
  return cleaned.toLowerCase().endsWith(".pdf") ? cleaned : `${cleaned}.pdf`;
}

function isAllowedRemoteUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    if (parsed.hostname !== "res.cloudinary.com") return false;
    const configuredCloud = process.env.CLOUDINARY_CLOUD_NAME;
    if (configuredCloud) {
      const firstSeg = parsed.pathname.split("/").filter(Boolean)[0];
      if (firstSeg && firstSeg !== configuredCloud) return false;
    }
    return true;
  } catch {
    return false;
  }
}

// Same-origin PDF proxy for reliable inline preview (<iframe>) and cross-origin download.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rawUrl = (searchParams.get("url") || "").trim();
  const isDownload = searchParams.get("download") === "1";
  const filename = sanitizeFilename(searchParams.get("name"), "document.pdf");

  if (!rawUrl) {
    return NextResponse.json({ error: "Missing url parameter." }, { status: 400 });
  }

  const disposition = `${isDownload ? "attachment" : "inline"}; filename="${filename}"`;

  // 1. Local file inside public/ (e.g. /Pranshul_ResumeNovember.pdf)
  if (rawUrl.startsWith("/") && !rawUrl.startsWith("//")) {
    const publicDir = path.resolve(process.cwd(), "public");
    const relPath = decodeURIComponent(rawUrl.split("?")[0]).replace(/^\/+/, "");
    const targetPath = path.resolve(publicDir, relPath);

    if (!targetPath.startsWith(publicDir + path.sep) || !fs.existsSync(targetPath)) {
      return NextResponse.json({ error: "File not found." }, { status: 404 });
    }

    const buffer = fs.readFileSync(targetPath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": disposition,
        "Cache-Control": "public, max-age=300",
        "X-Frame-Options": "SAMEORIGIN",
      },
    });
  }

  // 2. Remote Cloudinary asset
  if (!isAllowedRemoteUrl(rawUrl)) {
    return NextResponse.json({ error: "Unsupported PDF source URL." }, { status: 400 });
  }

  try {
    let upstream = await fetch(rawUrl, { cache: "no-store" });

    // If Cloudinary blocks public PDF delivery (401/403), retry with server-signed API download URL.
    if ((upstream.status === 401 || upstream.status === 403) && !upstream.ok) {
      const signedUrl = getSignedCloudinaryDownloadUrl(rawUrl);
      if (signedUrl) {
        upstream = await fetch(signedUrl, { cache: "no-store" });
      }
    }

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Failed to fetch PDF (${upstream.status}).` },
        { status: upstream.status === 404 ? 404 : 502 }
      );
    }

    const bytes = await upstream.arrayBuffer();
    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": disposition,
        "Cache-Control": "public, max-age=300",
        "X-Frame-Options": "SAMEORIGIN",
      },
    });
  } catch (err) {
    console.error("[GET /api/media/pdf]", err);
    return NextResponse.json({ error: "Could not load PDF." }, { status: 502 });
  }
}
