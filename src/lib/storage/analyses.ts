import "server-only";
import { randomUUID } from "node:crypto";
import type { Answers } from "@/config/questions";
import type { Locale } from "@/i18n/routing";
import { db, PHOTOS_BUCKET } from "./client";
import type { CleanPhoto } from "./photos";
import {
  placeholderResults,
  type FreeResult,
  type StoredFree,
} from "./placeholder-result";
import { hashSecret, isSecretShape, newSecret } from "./secret";

/** How long a signed photo URL stays valid (seconds). */
const SIGNED_URL_SECONDS = 600;

/**
 * Creates the analysis, stores the cleaned photos in the private bucket and the placeholder
 * results. Returns the secret for the link: it is shown once and never stored in clear.
 * If anything fails half-way, what was already written is removed.
 */
export async function createAnalysis(input: {
  locale: Locale;
  answers: Answers;
  photos: CleanPhoto[];
}): Promise<string> {
  const secret = newSecret();
  const { free, full } = placeholderResults(input.photos.length);

  const { data, error } = await db()
    .from("analyses")
    .insert({
      secret_hash: hashSecret(secret),
      locale: input.locale,
      answers: input.answers,
      consent_at: new Date().toISOString(),
      status: "analyzed",
      free_result: free,
      full_result: full,
    })
    .select("id")
    .single();
  if (error || !data) throw new Error(`insert analysis: ${error?.message}`);
  const analysisId = data.id as string;

  const uploaded: string[] = [];
  try {
    const rows = [];
    for (const [i, photo] of input.photos.entries()) {
      const id = randomUUID();
      const path = `${analysisId}/${id}.jpg`;
      const { error: upError } = await db()
        .storage.from(PHOTOS_BUCKET)
        .upload(path, photo.data, { contentType: "image/jpeg", upsert: false });
      if (upError) throw new Error(`upload photo: ${upError.message}`);
      uploaded.push(path);
      rows.push({
        id,
        analysis_id: analysisId,
        position: i + 1,
        storage_path: path,
        width: photo.width,
        height: photo.height,
        bytes: photo.bytes,
      });
    }
    if (rows.length) {
      const { error: rowsError } = await db().from("images").insert(rows);
      if (rowsError) throw new Error(`insert images: ${rowsError.message}`);
    }
  } catch (error) {
    if (uploaded.length)
      await db().storage.from(PHOTOS_BUCKET).remove(uploaded);
    await db().from("analyses").delete().eq("id", analysisId);
    throw error;
  }

  return secret;
}

export type ResultView = {
  locale: Locale;
  free: FreeResult;
  /** The user's photos, through signed URLs valid a few minutes. Empty once deleted. */
  photos: { position: number; url: string }[];
  photosDeleted: boolean;
};

type AnalysisRow = {
  id: string;
  locale: Locale;
  free_result: StoredFree | null;
  photos_deleted_at: string | null;
};

async function findBySecret(secret: string): Promise<AnalysisRow | null> {
  if (!isSecretShape(secret)) return null;
  // full_result is deliberately not selected: the paid diagnosis never leaves the server here.
  const { data, error } = await db()
    .from("analyses")
    .select("id, locale, free_result, photos_deleted_at")
    .eq("secret_hash", hashSecret(secret))
    .gt("delete_after", new Date().toISOString())
    .maybeSingle();
  if (error) throw new Error(`find analysis: ${error.message}`);
  return (data as AnalysisRow | null) ?? null;
}

/** The free result for this link, in the page's language. null = unknown, expired or deleted. */
export async function getFreeResult(
  secret: string,
  locale: Locale,
): Promise<ResultView | null> {
  const row = await findBySecret(secret);
  if (!row?.free_result) return null;

  const { data: images, error } = await db()
    .from("images")
    .select("position, storage_path")
    .eq("analysis_id", row.id)
    .gt("delete_after", new Date().toISOString())
    .order("position");
  if (error) throw new Error(`list images: ${error.message}`);

  let photos: ResultView["photos"] = [];
  if (images?.length) {
    const { data: signed, error: signError } = await db()
      .storage.from(PHOTOS_BUCKET)
      .createSignedUrls(
        images.map((i) => i.storage_path as string),
        SIGNED_URL_SECONDS,
      );
    if (signError) throw new Error(`sign urls: ${signError.message}`);
    photos = images.flatMap((img, i) =>
      signed?.[i]?.signedUrl
        ? [{ position: img.position as number, url: signed[i].signedUrl }]
        : [],
    );
  }

  return {
    locale: row.locale,
    free: row.free_result[locale] ?? row.free_result[row.locale],
    photos,
    photosDeleted: Boolean(row.photos_deleted_at) || !images?.length,
  };
}

/** Is there a live analysis behind this link? */
export async function analysisExists(secret: string): Promise<boolean> {
  return Boolean(await findBySecret(secret));
}

async function removePhotos(analysisId: string): Promise<void> {
  const { data: images, error } = await db()
    .from("images")
    .select("id, storage_path")
    .eq("analysis_id", analysisId);
  if (error) throw new Error(`list images: ${error.message}`);
  if (images?.length) {
    const { error: rmError } = await db()
      .storage.from(PHOTOS_BUCKET)
      .remove(images.map((i) => i.storage_path as string));
    if (rmError) throw new Error(`remove photos: ${rmError.message}`);
    const { error: delError } = await db()
      .from("images")
      .delete()
      .eq("analysis_id", analysisId);
    if (delError) throw new Error(`delete images: ${delError.message}`);
  }
}

/** « Supprimer mes photos maintenant »: files and rows, right away. */
export async function deletePhotosBySecret(secret: string): Promise<boolean> {
  const row = await findBySecret(secret);
  if (!row) return false;
  await removePhotos(row.id);
  await db()
    .from("analyses")
    .update({ photos_deleted_at: new Date().toISOString() })
    .eq("id", row.id);
  return true;
}

/** « Supprimer toute mon analyse »: photos, answers, results, payments. The link stops working. */
export async function deleteAnalysisBySecret(secret: string): Promise<boolean> {
  const row = await findBySecret(secret);
  if (!row) return false;
  await removePhotos(row.id);
  const { error } = await db().from("analyses").delete().eq("id", row.id);
  if (error) throw new Error(`delete analysis: ${error.message}`);
  return true;
}
