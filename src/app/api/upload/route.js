import { NextResponse } from "next/server";
import { getSessionAdmin } from "@/lib/auth";
import { deleteFromCloudinary, uploadToCloudinary } from "@/lib/cloudinary";
import { parseCloudinaryUrl } from "@/lib/cloudinaryUrl";

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

// Accepts either multipart/form-data (file + folder + kind) or JSON ({ dataUrl, folder, kind })
// and uploads images or PDFs to Cloudinary.
export async function POST(request) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    const contentType = request.headers.get("content-type") || "";
    let source = null;
    let folder = "portfolio";
    let kind = "auto";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file");
      folder = String(formData.get("folder") || "portfolio");
      kind = String(formData.get("kind") || "auto");

      if (!file || typeof file === "string") {
        return NextResponse.json({ error: "No file provided." }, { status: 400 });
      }
      if (file.size > MAX_UPLOAD_BYTES) {
        return NextResponse.json(
          { error: "File exceeds 10 MB upload limit." },
          { status: 400 }
        );
      }

      const isPdf =
        file.type === "application/pdf" ||
        (file.name && file.name.toLowerCase().endsWith(".pdf"));
      if (kind === "pdf" && !isPdf) {
        return NextResponse.json(
          { error: "Please select a valid PDF file." },
          { status: 400 }
        );
      }
      if (kind === "image" && file.type && !file.type.startsWith("image/")) {
        return NextResponse.json(
          { error: "Please select a valid image file." },
          { status: 400 }
        );
      }

      const arrayBuffer = await file.arrayBuffer();
      source = Buffer.from(arrayBuffer);
    } else {
      const body = await request.json();
      if (!body?.dataUrl) {
        return NextResponse.json({ error: "No file provided." }, { status: 400 });
      }
      source = body.dataUrl;
      folder = body.folder || "portfolio";
      kind = body.kind || "auto";
    }

    // Use "image" for images and "auto" for PDFs/mixed files so Cloudinary indexes PDFs cleanly.
    const resourceType = kind === "image" ? "image" : "auto";
    const uploaded = await uploadToCloudinary(source, { folder, resourceType });

    return NextResponse.json(uploaded);
  } catch (err) {
    console.error("[POST /api/upload]", err);
    return NextResponse.json(
      { error: err.message || "Upload failed." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    let url = "";
    try {
      const body = await request.json();
      url = String(body?.url || "").trim();
    } catch {
      const { searchParams } = new URL(request.url);
      url = String(searchParams.get("url") || "").trim();
    }

    if (!url || !parseCloudinaryUrl(url)) {
      return NextResponse.json(
        { error: "Valid Cloudinary asset URL is required." },
        { status: 400 }
      );
    }

    const deleted = await deleteFromCloudinary(url);
    if (!deleted.ok) {
      return NextResponse.json(
        { error: `Could not delete asset from Cloudinary (${deleted.result}).` },
        { status: 502 }
      );
    }

    return NextResponse.json(deleted);
  } catch (err) {
    console.error("[DELETE /api/upload]", err);
    return NextResponse.json(
      { error: err.message || "Could not delete asset from Cloudinary." },
      { status: 500 }
    );
  }
}
