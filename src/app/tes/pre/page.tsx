import Link from "next/link";
import { Suspense } from "react";
import { TestRunner } from "@/components/TestRunner";
import { loadTestQuestions } from "@/lib/content";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { toPublicQuestions } from "@/lib/test-scoring";

async function PreTestContent() {
  const user = await requireUser();
  const existing = await db.testScore.findFirst({
    where: { userId: user.id, kind: "pre" },
    orderBy: { createdAt: "asc" },
    select: { score: true, total: true },
  });

  if (existing) {
    return (
      <section className="lembar p-6">
        <h1 className="judul">Hasil pre-test</h1>
        <p className="mt-4 text-2xl font-bold text-tinta">
          Skor kamu: {existing.score} / {existing.total}
        </p>
        <p className="mt-2 leading-relaxed">
          Kunci jawaban dan pembahasan baru ditampilkan setelah kamu menyelesaikan post-test agar
          pengukuran belajar tetap adil.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href="/edukasi" className="btn-utama">
            Lanjut ke Halaman Edukasi
          </Link>
          <Link href="/tes/post" className="btn-garis">
            Kerjakan Post-test
          </Link>
        </div>
      </section>
    );
  }

  const questions = await loadTestQuestions();
  return <TestRunner kind="pre" questions={toPublicQuestions(questions)} />;
}

export default function PreTestPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Suspense fallback={<p className="text-sm text-abu">Memuat soal pre-test...</p>}>
        <PreTestContent />
      </Suspense>
    </main>
  );
}
