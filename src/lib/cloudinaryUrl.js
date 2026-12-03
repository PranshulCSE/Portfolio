/**
 * Pure client- & server-safe helpers for inspecting Cloudinary asset URLs.
 */

const VALID_RESOURCE_TYPES = new Set(["image", "video", "raw"]);

function isTransformationOrSigSegment(segment) {
  if (!segment) return false;
  if (/^s--[A-Za-z0-9_-]+--$/.test(segment)) return true;
  if (segment.includes(",")) return true;
  return false;
}

/**
 * Parses a Cloudinary delivery URL into its resource/publicId components.
 * Supports:
 * - /<cloud>/<resource_type>/<type>/v123/<public_id>.<ext>
 * - /<cloud>/<resource_type>/<type>/<transforms>/v123/<public_id>.<ext>
 * - /<cloud>/<resource_type>/<type>/<public_id>.<ext>
 */
export function parseCloudinaryUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;

  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    if (parsed.hostname !== "res.cloudinary.com") return null;

    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 4) return null;

    const [cloudName, resourceType, deliveryType, ...rest] = parts;
    if (!cloudName || !VALID_RESOURCE_TYPES.has(resourceType) || !deliveryType) {
      return null;
    }

    const versionIndex = rest.findIndex((seg) => /^v\d+$/.test(seg));
    let assetParts;
    if (versionIndex !== -1) {
      assetParts = rest.slice(versionIndex + 1);
    } else {
      let start = 0;
      while (start < rest.length - 1 && isTransformationOrSigSegment(rest[start])) {
        start += 1;
      }
      assetParts = rest.slice(start);
    }

    if (!assetParts || assetParts.length === 0) return null;

    const decodedParts = assetParts.map((seg) => {
      try {
        return decodeURIComponent(seg);
      } catch {
        return seg;
      }
    });

    const fullPath = decodedParts.join("/");
    const lastSlash = fullPath.lastIndexOf("/");
    const fileName = lastSlash !== -1 ? fullPath.slice(lastSlash + 1) : fullPath;

    let publicId = fullPath;
    let format = "";

    if (resourceType !== "raw") {
      const lastDot = fullPath.lastIndexOf(".");
      if (lastDot > lastSlash) {
        publicId = fullPath.slice(0, lastDot);
        format = fullPath.slice(lastDot + 1);
      }
    }

    if (!publicId) return null;

    return {
      cloudName,
      resourceType,
      deliveryType,
      publicId,
      format,
      fileName,
    };
  } catch {
    return null;
  }
}

export function isCloudinaryUrl(rawUrl) {
  return Boolean(parseCloudinaryUrl(rawUrl));
}
