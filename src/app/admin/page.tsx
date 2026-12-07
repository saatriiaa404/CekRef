import { Suspense } from "react";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { summarizeTestScores } from "@/lib/test-scoring";

function formatAvg(value: number | null): string {
  if (value === null) return "—";
  return value.toFixed(1).replace(".", ",");
}

function formatDiff(value: number | null): string {
  if (value === null) return "—";
  const formatted = value.toFixed(1).replace(".", ",");
  return value > 0 ? `+${formatted}` : formatted;
}

async function AdminContent() {
  await requireAdmin();

  const [users, scores] = await Promise.all([
    db.user.findMany({ select: { id: true, email: true } }),
    db.testScore.findMany({
      orderBy: { createdAt: "asc" },
      select: { userId: true, kind: true, score: true, total: true },
    }),
  ]);

  const summary = summarizeTestScores(users, scores);

  const stats: Array<[string, string, string]> = [
    ["Peserta", String(summary.participantCount), "text-tinta"],
    ["Rata-rata pre-test", formatAvg(summary.preAverage), "text-tinta"],
    ["Rata-rata post-test", formatAvg(summary.postAverage), "text-tinta"],
    ["Peningkatan", formatDiff(summary.improvement), "text-hijau"],
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="judul">Ringkasan pre-test dan post-test</h1>
        <p className="mt-2 max-w-[68ch] leading-relaxed">
          Rekap rata-rata skor seluruh peserta untuk mengevaluasi peningkatan literasi sitasi.
        </p>
      </div>

      <dl className="flex flex-wrap gap-x-12 gap-y-5">
        {stats.map(([label, value, color]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-sm text-abu">{label}</dt>
            <dd className={`text-4xl leading-none font-bold ${color}`}>{value}</dd>
          </div>
        ))}
      </dl>

      <section className="space-y-4">
        <h2 className="subjudul">Rincian per peserta</h2>

        {summary.participants.length === 0 ? (
          <p className="text-abu">Belum ada peserta yang mengumpulkan pre-test atau post-test.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[0.9375rem]">
              <thead>
                <tr className="border-b-2 border-tinta">
                  <th scope="col" className="py-2 pr-6 font-bold">Email</th>
                  <th scope="col" className="py-2 pr-6 font-bold">Pre-test</th>
                  <th scope="col" className="py-2 pr-6 font-bold">Post-test</th>
                  <th scope="col" className="py-2 font-bold">Selisih</th>
                </tr>
              </thead>
              <tbody>
                {summary.participants.map((p) => {
                  const diff =
                    p.preScore !== null && p.postScore !== null
                      ? p.postScore - p.preScore
                      : null;
                  return (
                    <tr key={p.userId} className="border-b border-dotted border-garis">
                      <td className="py-2.5 pr-6 font-bold text-tinta">{p.email}</td>
                      <td className="py-2.5 pr-6">
                        {p.preScore !== null ? `${p.preScore} / ${p.preTotal}` : "—"}
                      </td>
                      <td className="py-2.5 pr-6">
                        {p.postScore !== null ? `${p.postScore} / ${p.postTotal}` : "—"}
                      </td>
                      <td className="py-2.5">{diff === null ? "—" : diff > 0 ? `+${diff}` : diff}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Suspense fallback={<p className="text-sm text-abu">Memuat ringkasan admin...</p>}>
        <AdminContent />
      </Suspense>
    </main>
  );
}
