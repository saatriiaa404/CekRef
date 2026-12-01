"use server";

import { checkParsed } from "@/engine/check";
import type { CheckResult } from "@/engine/types";
import { applyCorrection, type CorrectionForm } from "@/lib/correction";
import { getCrossref } from "@/lib/crossref-server";
import { db } from "@/lib/db";
import { getUserHistoryById, replaceHistoryResult } from "@/lib/history";
import { getCurrentUser } from "@/lib/session";

export type RecheckOutcome = { ok: true; result: CheckResult } | { ok: false; error: string };

/**
 * Re-checks one entry with the user's corrections. The original parse is read from the
 * user's own history on the server (never trusted from the browser), then the stored result is replaced.
 */
export async function recheckAction(historyId: string, index: number, form: CorrectionForm): Promise<RecheckOutcome> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Silakan masuk terlebih dahulu." };

  const history = await getUserHistoryById(db, user.id, historyId);
  const original = history?.results[index];
  if (!original) return { ok: false, error: "Hasil pemeriksaan tidak ditemukan. Muat ulang halaman lalu coba lagi." };

  try {
    const corrected = applyCorrection(original.parsed, {
      authors: String(form.authors ?? ""),
      year: String(form.year ?? ""),
      title: String(form.title ?? ""),
      venue: String(form.venue ?? ""),
      doi: String(form.doi ?? ""),
    });
    const result = await checkParsed(corrected, { crossref: await getCrossref() });
    await replaceHistoryResult(db, user.id, historyId, index, result);
    return { ok: true, result };
  } catch (error) {
    console.error("Re-check failed:", error);
    return { ok: false, error: "Terjadi kesalahan saat memeriksa ulang. Coba lagi beberapa saat lagi." };
  }
}
