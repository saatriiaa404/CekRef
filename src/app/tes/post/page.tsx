import Link from "next/link";
import { Suspense } from "react";
import { TestRunner } from "@/components/TestRunner";
import { loadTestQuestions } from "@/lib/content";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { toPublicQuestions, type QuestionAnswer } from "@/lib/test-scoring";

const ANSWER_LABEL: Record<QuestionAnswer, string> = {
  real: "Asli",
  problematic: "Bermasalah",
};

function parseAnswers(raw: string | null): Record<string, QuestionAnswer> {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, QuestionAnswer>;
  } catch {
    return {};
  }
}

// The post-test is taken once, after the pre-test (also enforced in submitTestAction).
async function PostTestContent() {
  const user = await requireUser();
  const questions = await loadTestQuestions();

  const [preScore, post] = await Promise.all([
    db.testScore.findFirst({
      where: { userId: user.id, kind: "pre" },
      orderBy: { createdAt: "asc" },
      select: { score: true, total: true },
    }),
    db.testScore.findFirst({
      where: { userId: user.id, kind: "post" },
      orderBy: { createdAt: "asc" },
      select: { score: true, total: true, answers: true },
    }),
  ]);

  if (!preScore) {
    return (
      <section className="lembar p-6">
        <h1 className="judul">Post-test</h1>
        <p className="mt-3 leading-relaxed">
          Kerjakan pre-test terlebih dahulu. Skor pre-test dan post-test dibandingkan untuk melihat
          perkembangan pemahamanmu.
        </p>
        <Link href="/tes/pre" className="btn-utama mt-5">
          Kerjakan Pre-test
        </Link>
      </section>
    );
  }

  if (!post) {
    return <TestRunner kind="post" questions={toPublicQuestions(questions)} />;
  }

  const userAnswers = parseAnswers(post.answers);
  const diff = preScore ? post.score - preScore.score : null;

  return (
    <div className="space-y-10">
      <section className="lembar p-6">
        <h1 className="judul">Hasil post-test</h1>
        <p className="mt-4 text-2xl font-bold text-tinta">
          Skor kamu: {post.score} / {post.total}
        </p>

        {preScore && diff !== null && (
          <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4 border-t border-dotted border-garis pt-4">
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-abu">Pre-test</dt>
              <dd className="text-2xl font-bold text-tinta">
                {preScore.score} / {preScore.total}
              </dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-abu">Post-test</dt>
              <dd className="text-2xl font-bold text-tinta">
                {post.score} / {post.total}
              </dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-abu">Perubahan</dt>
              <dd className="text-2xl font-bold text-tinta">
                {diff > 0 ? `+${diff}` : diff}
              </dd>
            </div>
          </dl>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/edukasi" className="btn-garis">
            Kembali ke Edukasi
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="subjudul">Pembahasan setiap soal</h2>
        <ol className="border-t-2 border-tinta">
        {questions.map((question, index) => {
          const chosen = userAnswers[question.id];
          const isCorrect = chosen === question.answer;
          return (
            <li key={question.id} className="border-b border-dotted border-garis py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold text-tinta">Soal {index + 1}</h3>
                <span className={isCorrect ? "font-bold text-hijau" : "font-bold text-mustard-tua"}>
                  {isCorrect ? "Jawaban tepat" : "Perlu diperhatikan"}
                </span>
              </div>

              <p className="lembar mt-3 p-3.5 text-[0.9375rem] leading-relaxed text-tinta">
                {question.reference}
              </p>

              <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
                <span>
                  Jawabanmu:{" "}
                  <strong className="text-tinta">{chosen ? ANSWER_LABEL[chosen] : "Tidak ada"}</strong>
                </span>
                <span>
                  Kunci: <strong className="text-tinta">{ANSWER_LABEL[question.answer]}</strong>
                </span>
              </p>

              <p className="mt-2 leading-relaxed">{question.explanation}</p>
            </li>
          );
        })}
        </ol>
      </section>
    </div>
  );
}

export default function PostTestPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Suspense fallback={<p className="text-sm text-abu">Memuat soal post-test...</p>}>
        <PostTestContent />
      </Suspense>
    </main>
  );
}
