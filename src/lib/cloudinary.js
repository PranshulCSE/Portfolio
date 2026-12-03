import { v2 as cloudinary } from "cloudinary";
import { parseCloudinaryUrl } from "./cloudinaryUrl";

function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

function assertConfigured() {
  if (!isCloudinaryConfigured()) {
    throw new Error(
      "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to .env.local."
    );
  }
  configureCloudinary();
}

// Uploads a Buffer or base64 data URL to Cloudinary and returns metadata + secure URL.
export async function uploadToCloudinary(
  source,
  { folder = "portfolio", resourceType = "auto", publicId } = {}
) {
  assertConfigured();

  const options = {
    folder,
    resource_type: resourceType,
    use_filename: true,
    unique_filename: true,
  };
  if (publicId) {
    options.public_id = publicId;
  }

  let result;
  if (Buffer.isBuffer(source)) {
    result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(options, (err, res) => {
        if (err) reject(err);
        else resolve(res);
      });
      stream.end(source);
    });
  } else {
    result = await cloudinary.uploader.upload(source, options);
  }

  // Generate an optional first-page JPG thumbnail when uploading a PDF as resource_type "image".
  let previewImageUrl = "";
  if (result.resource_type === "image" && result.format === "pdf") {
    previewImageUrl = cloudinary.url(result.public_id, {
      resource_type: "image",
      format: "jpg",
      page: 1,
      width: 900,
      crop: "limit",
      quality: "auto",
      secure: true,
    });
  }

  return {
    url: result.secure_url,
    publicId: result.public_id,
    resourceType: result.resource_type,
    format: result.format || "",
    bytes: result.bytes || 0,
    previewImageUrl,
  };
}

// Legacy helper kept for backwards compatibility.
export async function uploadImage(fileDataUrl, folder = "portfolio") {
  const uploaded = await uploadToCloudinary(fileDataUrl, {
    folder,
    resourceType: "image",
  });
  return uploaded.url;
}

// Deletes an existing Cloudinary asset by its delivery URL.
export async function deleteFromCloudinary(assetUrl) {
  assertConfigured();

  const parsed = parseCloudinaryUrl(assetUrl);
  if (!parsed) {
    throw new Error("Invalid Cloudinary asset URL.");
  }

  const configuredCloud = process.env.CLOUDINARY_CLOUD_NAME;
  if (configuredCloud && parsed.cloudName !== configuredCloud) {
    throw new Error("Asset belongs to a different Cloudinary account.");
  }

  const response = await cloudinary.uploader.destroy(parsed.publicId, {
    resource_type: parsed.resourceType,
    type: parsed.deliveryType,
    invalidate: true,
  });

  const result = response?.result || "unknown";
  return {
    ok: result === "ok" || result === "not found",
    result,
    alreadyMissing: result === "not found",
    publicId: parsed.publicId,
    resourceType: parsed.resourceType,
  };
}

// Generates a short-lived signed download URL for a Cloudinary asset (useful if public PDF delivery is restricted).
export function getSignedCloudinaryDownloadUrl(assetUrl) {
  if (!isCloudinaryConfigured()) return null;
  configureCloudinary();

  const parsed = parseCloudinaryUrl(assetUrl);
  if (!parsed) return null;

  const format =
    parsed.resourceType === "raw" ? "" : parsed.format || "pdf";

  return cloudinary.utils.private_download_url(parsed.publicId, format, {
    resource_type: parsed.resourceType,
    type: parsed.deliveryType,
    expires_at: Math.floor(Date.now() / 1000) + 300,
  });
}
