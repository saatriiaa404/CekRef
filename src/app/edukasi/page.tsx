import Link from "next/link";
import { Suspense } from "react";
import { loadEducationContent } from "@/lib/content";

// Reading content/edukasi.json is async, so with cacheComponents it must sit inside <Suspense>.
export default function EdukasiPage() {
  return (
    <Suspense
      fallback={<p className="mx-auto max-w-5xl px-4 py-10 text-sm text-abu">Memuat materi edukasi...</p>}
    >
      <EdukasiContent />
    </Suspense>
  );
}

async function EdukasiContent() {
  const content = await loadEducationContent();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="max-w-[72ch] space-y-12">
        <header className="space-y-3">
          <h1 className="judul">{content.title}</h1>
          <p className="text-lg leading-relaxed">{content.subtitle}</p>
        </header>

        <section className="space-y-4">
          <h2 className="subjudul">{content.whyAiTitle}</h2>
          <div className="space-y-3 leading-relaxed">
            {content.whyAiParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-6 border-t-2 border-tinta">
            {content.whyAiExamples.map((example, index) => (
              <li key={index} className="border-b border-dotted border-garis py-4">
                <p className="font-bold text-tinta">{example.label}</p>
                <p className="mt-1 text-[0.9375rem] leading-relaxed">{example.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="subjudul">{content.manualStepsTitle}</h2>
          <ol className="space-y-8">
            {content.manualSteps.map((step) => (
              <li key={step.number} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[4rem_minmax(0,1fr)]">
                <span aria-hidden="true" className="text-5xl leading-none font-bold text-marun sm:text-6xl">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-tinta">{step.title}</h3>
                  <p className="mt-2 leading-relaxed">{step.description}</p>
                  <p className="mt-3 border-l-[3px] border-mustard pl-3 text-[0.9375rem] leading-relaxed">
                    <span className="font-bold text-tinta">Tips:</span> {step.tip}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <aside className="catatan">{content.closingNote}</aside>

        <div className="flex flex-wrap items-center gap-4">
          <Link href="/" className="btn-utama">
            Coba cek daftar pustakamu
          </Link>
          <Link href="/tes/post" className="btn-garis">
            Kerjakan post-test
          </Link>
        </div>
      </div>
    </main>
  );
}
