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
    <div className="space-y-6">
      <form onSubmit={check} className="space-y-2">
        <label htmlFor="daftar-pustaka" className="sr-only">
          Daftar pustaka
        </label>
        <textarea
          id="daftar-pustaka"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={10}
          placeholder={"[1] J. Schmidhuber, “Deep learning in neural networks: An overview,” Neural Networks, ...\n[2] ..."}
          className="w-full rounded-xl border border-zinc-300 bg-white p-3 font-mono text-sm text-zinc-900 shadow-xs focus:border-zinc-500 focus:outline-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-zinc-500">
            {number(validation.charCount)} / {number(MAX_REFERENCE_CHARACTERS)} karakter · {validation.entryCount}{" "}
            referensi
          </p>
          <button
            type="submit"
            disabled={!validation.ok || status === "running"}
            className="rounded-lg bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
          >
            {status === "running" ? "Memeriksa..." : "Periksa"}
          </button>
        </div>
        {showLimitError && !validation.ok && (
          <p role="alert" className="rounded-md border border-amber-300 bg-amber-50 p-2.5 text-sm text-amber-900">
            {validation.error}
          </p>
        )}
      </form>

      {status === "running" && (
        <div className="space-y-2" aria-live="polite">
          <p className="text-sm font-medium text-zinc-800">
            Memeriksa {progress.done} dari {progress.total} referensi...
          </p>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="h-2 overflow-hidden rounded-full bg-zinc-200"
          >
            <div className="h-full bg-zinc-800 transition-all" style={{ width: `${percent}%` }} />
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
          {error}
        </p>
      )}

      {results.length > 0 && <HistoryDetailView results={results} onRecheck={recheck} />}
    </div>
  );
}
