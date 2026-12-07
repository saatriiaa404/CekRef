"use client";

import { useState } from "react";
import type { ParsedReference } from "@/engine/types";
import { correctionFormFrom, type CorrectionForm } from "@/lib/correction";

const INPUT = "isian text-[0.9375rem]";
const LABEL = "block text-sm font-bold text-tinta";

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
    <details className="lembar p-4">
      <summary className="cursor-pointer font-bold text-marun">Koreksi hasil pembacaan</summary>
      <form onSubmit={submit} className="mt-3 space-y-4">
        <p className="text-sm text-abu">Sistem salah membaca referensimu? Perbaiki lalu cek ulang.</p>

        <label className={LABEL}>
          Penulis (nama belakang, satu per baris)
          <textarea rows={3} value={form.authors} onChange={update("authors")} className={INPUT} />
        </label>
        <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
          <label className={LABEL}>
            Tahun
            <input inputMode="numeric" value={form.year} onChange={update("year")} className={INPUT} />
          </label>
          <label className={LABEL}>
            DOI
            <input value={form.doi} onChange={update("doi")} placeholder="10.xxxx/..." className={INPUT} />
          </label>
        </div>
        <label className={LABEL}>
          Judul
          <input value={form.title} onChange={update("title")} className={INPUT} />
        </label>
        <label className={LABEL}>
          Jurnal/Konferensi
          <input value={form.venue} onChange={update("venue")} className={INPUT} />
        </label>

        <p className="bg-kertas p-3 text-sm leading-relaxed">
          <span className="font-bold text-tinta">Teks asli:</span> {parsed.raw}
        </p>

        {error && (
          <p role="alert" className="galat">
            {error}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pending}
            className="btn-utama"
          >
            {pending ? "Memeriksa ulang..." : "Cek ulang"}
          </button>
        </div>
      </form>
    </details>
  );
}
