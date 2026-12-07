"use client";

import { useMemo, useState } from "react";
import { recheckAction } from "@/app/actions/check";
import type { CheckResult } from "@/engine/types";
import { readCheckStream } from "@/lib/check-stream";
import type { CorrectionForm } from "@/lib/correction";
import { MAX_REFERENCE_CHARACTERS, validateReferenceInput } from "@/lib/validation";
import { HistoryDetailView } from "./HistoryDetailView";

type Status = "idle" | "running" | "done";

const number = (value: number) => value.toLocaleString("id-ID");

/** Halaman Cek: paste a reference list, follow progress, read and correct the results. */
export function CheckForm() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [results, setResults] = useState<CheckResult[]>([]);
  const [historyId, setHistoryId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const validation = useMemo(() => validateReferenceInput(text), [text]);
  const showLimitError = text.trim() !== "" && !validation.ok;

  async function check(event: React.FormEvent) {
    event.preventDefault();
    if (!validation.ok || status === "running") return;

    setStatus("running");
    setError(null);
    setResults([]);
    setHistoryId(null);
    setProgress({ done: 0, total: validation.entryCount });

    try {
      const response = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!response.ok || !response.body) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Pemeriksaan gagal dimulai. Coba lagi.");
      }

      let finished = false;
      await readCheckStream(response.body, (event) => {
        if (event.type === "progress") setProgress({ done: event.done, total: event.total });
        else if (event.type === "error") setError(event.message);
        else {
          finished = true;
          setResults(event.results);
          setHistoryId(event.historyId);
        }
      });
      if (!finished) setError((current) => current ?? "Pemeriksaan terputus. Coba lagi.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Pemeriksaan gagal. Coba lagi.");
    } finally {
      setStatus("done");
    }
  }

  async function recheck(index: number, form: CorrectionForm): Promise<string | null> {
    if (!historyId) return "Hasil pemeriksaan belum tersimpan. Periksa ulang daftar pustakanya.";
    const outcome = await recheckAction(historyId, index, form);
    if (!outcome.ok) return outcome.error;
    setResults((current) => current.map((item, i) => (i === index ? outcome.result : item)));
    return null;
  }

  const percent = progress.total === 0 ? 0 : Math.round((progress.done / progress.total) * 100);

  return (
    <div>
      <div className="bg-pita py-6">
        <form onSubmit={check} className="mx-auto max-w-5xl px-4">
          <label htmlFor="daftar-pustaka" className="sr-only">
            Daftar pustaka
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <textarea
              id="daftar-pustaka"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={9}
              placeholder={"[1] J. Schmidhuber, “Deep learning in neural networks: An overview,” Neural Networks, ...\n[2] ..."}
              className="min-h-40 w-full flex-1 rounded border-[1.5px] border-garis bg-white p-3 text-[0.9375rem] leading-relaxed text-tinta placeholder:text-abu focus:border-tinta"
            />
            <button
              type="submit"
              disabled={!validation.ok || status === "running"}
              className="btn-utama py-4 text-2xl sm:w-44"
            >
              {status === "running" ? "Memeriksa..." : "Periksa"}
            </button>
          </div>
          <p className="mt-2 text-sm text-abu">
            {number(validation.charCount)} dari {number(MAX_REFERENCE_CHARACTERS)} karakter, {validation.entryCount}{" "}
            referensi
          </p>
          {showLimitError && !validation.ok && (
            <p role="alert" className="galat mt-3">
              {validation.error}
            </p>
          )}
        </form>
      </div>

      <div className="mx-auto max-w-5xl space-y-6 px-4">
        <p className="mt-7 text-center text-xl tracking-wide text-abu">periksa dulu, baru kutip.</p>

        {status === "running" && (
          <div className="space-y-2" aria-live="polite">
            <p className="font-bold text-tinta">
              Memeriksa {progress.done} dari {progress.total} referensi...
            </p>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              className="h-3 overflow-hidden border-[1.5px] border-tinta bg-white"
            >
              <div className="h-full bg-marun transition-all" style={{ width: `${percent}%` }} />
            </div>
          </div>
        )}

        {error && (
          <p role="alert" className="galat">
            {error}
          </p>
        )}

        {results.length > 0 && <HistoryDetailView results={results} onRecheck={recheck} />}
      </div>
    </div>
  );
}
