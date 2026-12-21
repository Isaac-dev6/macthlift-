"use server";

import {
  deleteAnalysisBySecret,
  deletePhotosBySecret,
} from "@/lib/storage/analyses";
import { isStorageConfigured } from "@/lib/storage/client";

export type DeleteResult = { ok: boolean };

/** « Supprimer mes photos maintenant »: the files and their rows, immediately. */
export async function deletePhotosAction(
  secret: string,
): Promise<DeleteResult> {
  if (!isStorageConfigured() || typeof secret !== "string")
    return { ok: false };
  try {
    return { ok: await deletePhotosBySecret(secret) };
  } catch (error) {
    console.error("deletePhotosAction", error);
    return { ok: false };
  }
}

/** « Supprimer toute mon analyse »: photos, answers and results. The link stops working. */
export async function deleteAnalysisAction(
  secret: string,
): Promise<DeleteResult> {
  if (!isStorageConfigured() || typeof secret !== "string")
    return { ok: false };
  try {
    return { ok: await deleteAnalysisBySecret(secret) };
  } catch (error) {
    console.error("deleteAnalysisAction", error);
    return { ok: false };
  }
}
