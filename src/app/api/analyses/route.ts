import { NextResponse, type NextRequest } from "next/server";
import { cleanAnswers } from "@/config/questions";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { createAnalysis } from "@/lib/storage/analyses";
import { isStorageConfigured } from "@/lib/storage/client";
import { trackEvent } from "@/lib/storage/events";
import {
  cleanPhoto,
  PHOTO_LIMITS,
  type CleanPhoto,
} from "@/lib/storage/photos";

const NO_STORE = { "Cache-Control": "no-store" };
const MAX_BODY =
  PHOTO_LIMITS.maxCount * PHOTO_LIMITS.maxInputBytes + 1024 * 1024;

type ErrorCode =
  | "notConfigured"
  | "consent"
  | "noPhotos"
  | "tooMany"
  | "tooBig"
  | "unsupported"
  | "server";

function fail(code: ErrorCode, status: number) {
  return NextResponse.json({ error: code }, { status, headers: NO_STORE });
}

/**
 * Receives the questionnaire answers, the consent and the photos (multipart form), cleans
 * each photo (1600 px max, no EXIF/GPS), stores everything and answers with the secret of the
 * result link. The secret is only in this response: the browser puts it in the URL path.
 */
export async function POST(request: NextRequest) {
  if (!isStorageConfigured()) return fail("notConfigured", 503);

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY) return fail("tooBig", 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("server", 400);
  }

  const localeValue = String(form.get("locale") ?? "");
  const locale = hasLocale(routing.locales, localeValue)
    ? localeValue
    : routing.defaultLocale;

  // « J'ai 18 ans ou plus et ce sont mes propres photos » must be ticked.
  if (form.get("consent") !== "yes") return fail("consent", 400);

  const files = form
    .getAll("photos")
    .filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length === 0) return fail("noPhotos", 400);
  if (files.length > PHOTO_LIMITS.maxCount) return fail("tooMany", 400);
  if (files.some((f) => f.size > PHOTO_LIMITS.maxInputBytes))
    return fail("tooBig", 413);

  let answers = {};
  try {
    answers = cleanAnswers(JSON.parse(String(form.get("answers") ?? "{}")));
  } catch {
    answers = {};
  }

  const photos: CleanPhoto[] = [];
  for (const file of files) {
    try {
      photos.push(await cleanPhoto(Buffer.from(await file.arrayBuffer())));
    } catch {
      return fail("unsupported", 415);
    }
  }

  try {
    const secret = await createAnalysis({ locale, answers, photos });
    await trackEvent("upload_completed", locale);
    return NextResponse.json({ secret }, { status: 201, headers: NO_STORE });
  } catch (error) {
    console.error("create analysis failed", error);
    return fail("server", 500);
  }
}
