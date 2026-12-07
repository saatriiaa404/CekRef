import Link from "next/link";
import { Suspense } from "react";
import { db } from "@/lib/db";
import { LABEL_TEXT, listUserHistories } from "@/lib/history";
import { requireUser } from "@/lib/session";

const DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

async function HistoryListContent() {
  const user = await requireUser();
  const histories = await listUserHistories(db, user.id);

  if (histories.length === 0) {
    return (
      <section className="lembar max-w-2xl p-6">
        <p>Belum ada pengecekan. Mulai di halaman Cek.</p>
        <Link href="/" className="btn-utama mt-4">
          Ke Halaman Cek
        </Link>
      </section>
    );
  }

  return (
    <ol className="border-t-2 border-tinta">
      {histories.map((item) => (
        <li
          key={item.id}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-dotted border-garis py-4"
        >
          <div className="space-y-1">
            <p className="font-bold text-tinta">{DATE_FORMATTER.format(item.createdAt)}</p>
            <p className="text-[0.9375rem]">
              {item.entryCount} referensi:{" "}
              <span className="text-hijau">{item.counts.match} {LABEL_TEXT.match}</span>,{" "}
              <span className="text-mustard-tua">{item.counts.partial} {LABEL_TEXT.partial}</span>,{" "}
              <span className="text-abu">{item.counts.notFound} {LABEL_TEXT.not_found}</span>
            </p>
          </div>
          <Link href={`/riwayat/${item.id}`} className="btn-garis text-sm">
            Lihat
          </Link>
        </li>
      ))}
    </ol>
  );
}

export default function RiwayatPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <div>
        <h1 className="judul">Riwayat pengecekan</h1>
        <p className="mt-2">
          Daftar pemeriksaan daftar pustaka yang tersimpan di akunmu.
        </p>
      </div>

      <Suspense fallback={<p className="text-sm text-abu">Memuat riwayat...</p>}>
        <HistoryListContent />
      </Suspense>
    </main>
  );
}
