"use client";

import { useState } from "react";
import type { ParsedReference } from "@/engine/types";
import { correctionFormFrom, type CorrectionForm } from "@/lib/correction";

const INPUT =
  "mt-1 w-full rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none";

/** "Koreksi hasil pembacaan": edit what the parser read, then check that entry again. */
export function CorrectionPanel({
  parsed,
  onRecheck,
}: {
  parsed: ParsedReference;
  /** Resolves to an Indonesian error message, or null on success. */
  onRecheck: (form: CorrectionForm) => Promise<string | null>;
}) {
  const [form, setForm] = useState<CorrectionForm>(() => correctionFormFrom(parsed));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof CorrectionForm) => (event: { target: { value: string } }) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setError(await onRecheck(form));
    setPending(false);
  }

  return (
    <details className="rounded-lg border border-zinc-200 bg-white p-3.5">
      <summary className="cursor-pointer text-sm font-medium text-zinc-900">Koreksi hasil pembacaan</summary>
      <form onSubmit={submit} className="mt-3 space-y-3 text-sm">
        <p className="text-xs text-zinc-600">Sistem salah membaca referensimu? Perbaiki lalu cek ulang.</p>

        <label className="block text-xs font-medium text-zinc-700">
          Penulis (nama belakang, satu per baris)
          <textarea rows={3} value={form.authors} onChange={update("authors")} className={INPUT} />
        </label>
        <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
          <label className="block text-xs font-medium text-zinc-700">
            Tahun
            <input inputMode="numeric" value={form.year} onChange={update("year")} className={INPUT} />
          </label>
          <label className="block text-xs font-medium text-zinc-700">
            DOI
            <input value={form.doi} onChange={update("doi")} placeholder="10.xxxx/..." className={INPUT} />
          </label>
        </div>
        <label className="block text-xs font-medium text-zinc-700">
          Judul
          <input value={form.title} onChange={update("title")} className={INPUT} />
        </label>
        <label className="block text-xs font-medium text-zinc-700">
          Jurnal/Konferensi
          <input value={form.venue} onChange={update("venue")} className={INPUT} />
        </label>

        <p className="rounded-md bg-zinc-50 p-2.5 text-xs text-zinc-600">
          <span className="font-medium text-zinc-700">Teks asli:</span> {parsed.raw}
        </p>

        {error && (
          <p role="alert" className="rounded-md border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-900">
            {error}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
          >
            {pending ? "Memeriksa ulang..." : "Cek ulang"}
          </button>
        </div>
      </form>
    </details>
  );
}
