import "server-only";
import sharp from "sharp";
import { productConfig } from "@/config/product";

/** Upload limits, checked on the server whatever the browser sends. */
export const PHOTO_LIMITS = {
  maxCount: productConfig.upload.maxImages,
  maxInputBytes: 15 * 1024 * 1024,
  maxSide: 1600,
} as const;

const ACCEPTED = new Set([
  "jpeg",
  "png",
  "webp",
  "heif",
  "avif",
  "gif",
  "tiff",
]);

export type CleanPhoto = {
  data: Buffer;
  width: number;
  height: number;
  bytes: number;
};

/**
 * Turns an uploaded image into what we store:
 * - turned upright using its EXIF orientation, then
 * - resized to 1600 px on its longest side at most (never enlarged),
 * - re-encoded as JPEG with NO metadata: EXIF, GPS position, camera, ICC profile are all dropped
 *   (sharp writes no metadata unless asked to).
 * Throws "unsupported" when the file is not an image we can read.
 */
export async function cleanPhoto(input: Buffer): Promise<CleanPhoto> {
  let format: string | undefined;
  try {
    format = (await sharp(input).metadata()).format;
  } catch {
    throw new Error("unsupported");
  }
  if (!format || !ACCEPTED.has(format)) throw new Error("unsupported");

  const { data, info } = await sharp(input, {
    failOn: "error",
    limitInputPixels: 80_000_000,
  })
    .rotate()
    .resize({
      width: PHOTO_LIMITS.maxSide,
      height: PHOTO_LIMITS.maxSide,
      fit: "inside",
      withoutEnlargement: true,
    })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer({ resolveWithObject: true });

  return { data, width: info.width, height: info.height, bytes: info.size };
}
