"use client";

import Link from "next/link";
import { useState } from "react";
import { CorrectionPanel } from "./CorrectionPanel";
import type { CorrectionForm } from "@/lib/correction";
import {
  countLabels,
  FIELD_LABEL_TEXT,
  LABEL_TEXT,
  type FieldComparison,
  type LookupKind,
  type MatchLabel,
  type StoredCheckResult,
} from "@/lib/history";

const STAMP_CLASS: Record<MatchLabel, string> = {
  match: "cap-cocok",
  partial: "cap-sebagian",
  not_found: "cap-tidak",
};

const COUNT_CLASS: Record<MatchLabel, string> = {
  match: "text-hijau",
  partial: "text-mustard-tua",
  not_found: "text-abu",
};

const LOOKUP_TEXT: Record<LookupKind, string> = {
  doi: "dicocokkan lewat DOI",
  search: "dicocokkan lewat pencarian",
  none: "tanpa kandidat database",
};

/** A compared field below this similarity is marked as different. */
const LOW_SIMILARITY = 0.85;

function referenceTitle(item: StoredCheckResult): string {
  return item.parsed.title ?? item.parsed.raw;
}

/** In-text citation style: "Vaswani dkk. (2017)". */
function referenceMeta(item: StoredCheckResult): string | null {
  const firstAuthor = item.parsed.authors[0]?.family;
  const author = firstAuthor
    ? item.parsed.authors.length > 1 || item.parsed.etAl
      ? `${firstAuthor} dkk.`
      : firstAuthor
    : null;
  const year = item.parsed.year ? `(${item.parsed.year})` : null;
  const meta = [author, year].filter(Boolean).join(" ");
  return meta === "" ? null : meta;
}

const percentOf = (value: number) => `${Math.round(value * 100)}%`;

function isLow(field: FieldComparison): boolean {
  return field.similarity !== null && field.similarity < LOW_SIMILARITY;
}

function similarityText(field: FieldComparison): string {
  return field.similarity === null ? "tidak dibandingkan" : percentOf(field.similarity);
}

/**
 * Proofreader's mark on a value that differs from the database. Mustard, never maroon:
 * reference data is not marked in red (docs/UI.md section 1).
 */
const DIFFERENT = "text-mustard-tua underline decoration-mustard decoration-wavy underline-offset-4";

function Stamp({ label, score, order }: { label: MatchLabel; score: number; order: number }) {
  return (
    <span
      className={`cap cap-tera ${STAMP_CLASS[label]}`}
      style={{ animationDelay: `${Math.min(order, 12) * 70}ms` }}
    >
      <span className="block text-sm lg:text-base">{LABEL_TEXT[label]}</span>
      <span className="block text-2xl lg:text-3xl">{percentOf(score)}</span>
    </span>
  );
}

function ComparisonTable({ fields }: { fields: FieldComparison[] }) {
  return (
    <>
      {/* Wide screens (lg and up): one row per field. */}
      <table className="hidden w-full border-collapse text-left text-[0.9375rem] lg:table">
        <caption className="sr-only">Perbandingan data referensi dengan database Crossref</caption>
        <thead>
          <tr className="border-b-2 border-tinta">
            <th scope="col" className="py-2 pr-4 font-bold">Data</th>
            <th scope="col" className="py-2 pr-4 font-bold">Yang kamu tulis</th>
            <th scope="col" className="py-2 pr-4 font-bold">Di database (Crossref)</th>
            <th scope="col" className="py-2 font-bold">Kemiripan</th>
          </tr>
        </thead>
        <tbody>
          {fields.map((field) => {
            const low = isLow(field);
            return (
              <tr key={field.field} className="border-b border-dotted border-garis align-top">
                <th scope="row" className="py-2.5 pr-4 font-bold whitespace-nowrap text-tinta">
                  {FIELD_LABEL_TEXT[field.field]}
                </th>
                <td className={`py-2.5 pr-4 ${low ? DIFFERENT : ""}`}>{field.input ?? "—"}</td>
                <td className={`py-2.5 pr-4 ${low ? DIFFERENT : ""}`}>{field.database ?? "—"}</td>
                <td className={`py-2.5 whitespace-nowrap ${low ? "font-bold text-mustard-tua" : ""}`}>
                  {similarityText(field)}
                  {low && <span className="sr-only"> (berbeda)</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Narrow screens: each field stacked, so nothing needs horizontal scrolling. */}
      <dl className="space-y-4 text-[0.9375rem] lg:hidden">
        {fields.map((field) => {
          const low = isLow(field);
          return (
            <div key={field.field} className="border-b border-dotted border-garis pb-3">
              <dt className="flex justify-between gap-3 font-bold text-tinta">
                <span>{FIELD_LABEL_TEXT[field.field]}</span>
                <span className={low ? "text-mustard-tua" : "font-normal"}>
                  {similarityText(field)}
                  {low && <span className="sr-only"> (berbeda)</span>}
                </span>
              </dt>
              <dd className="mt-1">
                <span className="text-sm text-abu">Yang kamu tulis: </span>
                <span className={low ? DIFFERENT : ""}>{field.input ?? "—"}</span>
              </dd>
              <dd className="mt-1">
                <span className="text-sm text-abu">Di database: </span>
                <span className={low ? DIFFERENT : ""}>{field.database ?? "—"}</span>
              </dd>
            </div>
          );
        })}
      </dl>
    </>
  );
}

/** Re-check handler: resolves to an Indonesian error message, or null on success. */
type RecheckHandler = (index: number, form: CorrectionForm) => Promise<string | null>;

function DetailPanel({ item, index, onRecheck }: { item: StoredCheckResult; index: number; onRecheck?: RecheckHandler }) {
  return (
    <div id={`detail-${index}`} className="space-y-5 border-l-[3px] border-tinta py-1 pl-4 sm:pl-5">
      <p className="text-sm text-abu">
        Skor {percentOf(item.score)}, {LOOKUP_TEXT[item.lookup]}
        {item.fromCache ? ", dari cache" : ""}.
      </p>

      {item.best === null ? (
        <p>
          Tidak ada kandidat di Crossref.{" "}
          <Link href="/edukasi" className="tautan">
            Pelajari cara verifikasi manual di halaman Edukasi
          </Link>
          .
        </p>
      ) : (
        <ComparisonTable fields={item.fields} />
      )}

      {item.reasons.length > 0 && (
        <div>
          <h3 className="font-bold text-tinta">Alasan</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-[0.9375rem] leading-relaxed">
            {item.reasons.map((reason, idx) => (
              <li key={idx}>{reason}</li>
            ))}
          </ul>
        </div>
      )}

      {item.best?.doi && (
        <p className="text-[0.9375rem]">
          Buka artikel di database:{" "}
          <a
            href={`https://doi.org/${item.best.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="tautan break-all"
          >
            https://doi.org/{item.best.doi}
          </a>
        </p>
      )}

      {onRecheck && (
        // Keyed by the parse so the form resets to the corrected values after a re-check.
        <CorrectionPanel
          key={JSON.stringify(item.parsed)}
          parsed={item.parsed}
          onRecheck={(form) => onRecheck(index, form)}
        />
      )}
    </div>
  );
}

/**
 * Numbered result list with expandable field comparisons.
 * Read-only on /riwayat/[id]; on the Cek page, onRecheck adds the correction form.
 */
export function HistoryDetailView({
  results,
  onRecheck,
}: {
  results: StoredCheckResult[];
  onRecheck?: RecheckHandler;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const counts = countLabels(results);
  const summary: Array<[MatchLabel, number]> = [
    ["match", counts.match],
    ["partial", counts.partial],
    ["not_found", counts.notFound],
  ];

  return (
    <div className="space-y-6">
      <dl aria-label="Ringkasan hasil" className="flex flex-wrap gap-x-10 gap-y-4">
        {summary.map(([label, count]) => (
          <div key={label} className={`flex flex-col-reverse ${COUNT_CLASS[label]}`}>
            <dt className="text-sm">{LABEL_TEXT[label]}</dt>
            <dd className="text-4xl leading-none font-bold">{count}</dd>
          </div>
        ))}
      </dl>

      <ol className="border-t-2 border-tinta">
        {results.map((item, idx) => {
          const isOpen = openIndex === idx;
          const meta = referenceMeta(item);
          const extraReasons = item.reasons.length > 1 ? ` (+${item.reasons.length - 1} lainnya)` : "";
          return (
            <li key={idx} className="border-b border-dotted border-garis py-5">
              <div className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 gap-y-3 lg:grid-cols-[3.5rem_minmax(0,1fr)_12rem]">
                <span aria-hidden="true" className="row-start-1 text-xl font-bold text-abu lg:text-2xl">
                  [{idx + 1}]
                </span>
                <div className="col-start-2 row-start-2 min-w-0 lg:row-start-1">
                  <p className="leading-snug font-bold text-tinta">
                    <span className="sr-only">Referensi {idx + 1}: </span>
                    {referenceTitle(item)}
                  </p>
                  {meta && <p className="mt-1 text-sm text-abu">{meta}</p>}
                  <p className="mt-2 text-[0.9375rem] leading-relaxed">
                    {(item.reasons[0] ?? "—") + extraReasons}
                  </p>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`detail-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="tautan mt-2 text-sm"
                  >
                    {isOpen ? "Tutup" : "Detail"}
                  </button>
                </div>
                {/* After the text in reading order; placed above it on narrow screens. */}
                <div className="col-start-2 row-start-1 justify-self-start lg:col-start-3 lg:justify-self-end">
                  <Stamp label={item.label} score={item.score} order={idx} />
                </div>
              </div>
              {isOpen && (
                <div className="mt-5 sm:ml-[3.75rem] lg:ml-[4.5rem]">
                  <DetailPanel item={item} index={idx} onRecheck={onRecheck} />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <aside className="catatan max-w-[75ch]">
        &ldquo;Tidak Ditemukan di Database&rdquo; bukan berarti referensi tersebut tidak sah atau
        buatan AI. Banyak jurnal (terutama jurnal Indonesia) belum terdaftar di Crossref. Pelajari
        cara cek manual di{" "}
        <Link href="/edukasi" className="tautan">
          halaman Edukasi
        </Link>
        .
      </aside>
    </div>
  );
}
