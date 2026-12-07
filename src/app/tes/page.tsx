import Link from "next/link";
import { Suspense } from "react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";

async function TestOverviewContent() {
  const user = await requireUser();
  const scores = await db.testScore.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: { kind: true, score: true, total: true, createdAt: true },
  });

  const pre = scores.find((s) => s.kind === "pre");
  const post = scores.find((s) => s.kind === "post");

  const cards = [
    {
      title: "Pre-test",
      text: "Ukur kemampuan awalmu membedakan referensi asli dan bermasalah.",
      score: pre,
      href: "/tes/pre",
      action: pre ? "Lihat Skor Pre-test" : "Kerjakan Pre-test",
      primary: !pre,
    },
    {
      title: "Post-test",
      text: "Uji kembali pemahamanmu setelah membaca Edukasi dan melihat pembahasan soal.",
      score: post,
      href: "/tes/post",
      action: post ? "Lihat Hasil & Pembahasan" : "Kerjakan Post-test",
      primary: Boolean(pre) && !post,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="judul">Pre-test dan post-test</h1>
        <p className="mt-2 max-w-[68ch] leading-relaxed">
          Alur yang disarankan: kerjakan Pre-test, pelajari halaman Edukasi, lalu kerjakan Post-test.
        </p>
      </div>

      <ol className="grid gap-5 sm:grid-cols-2">
        {cards.map((card) => (
          <li key={card.title} className="lembar flex flex-col justify-between p-6">
            <div>
              <h2 className="subjudul">{card.title}</h2>
              <p className="mt-2 leading-relaxed">{card.text}</p>
              {card.score ? (
                <p className="mt-4 font-bold text-hijau">
                  Sudah dikerjakan, skor {card.score.score} / {card.score.total}
                </p>
              ) : (
                <p className="mt-4 text-abu">Belum dikerjakan</p>
              )}
            </div>
            <div className="mt-6">
              <Link href={card.href} className={card.primary ? "btn-utama" : "btn-garis"}>
                {card.action}
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function TesPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Suspense fallback={<p className="text-sm text-abu">Memuat ringkasan tes...</p>}>
        <TestOverviewContent />
      </Suspense>
    </main>
  );
}
