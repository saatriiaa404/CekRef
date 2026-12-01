import Link from "next/link";
import { Suspense } from "react";
import { CheckForm } from "@/components/CheckForm";
import { db } from "@/lib/db";
import { hasCompletedPreTest } from "@/lib/pretest";
import { requireUser } from "@/lib/session";

// Halaman Cek: login required, and the pre-test comes first (DECISIONS 2026-12-01).
async function CekContent() {
  const user = await requireUser();

  if (!(await hasCompletedPreTest(db, user.id))) {
    return (
      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs">
        <h2 className="text-lg font-semibold text-zinc-900">Kerjakan pre-test dulu</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          Sebelum memakai CekRef, kerjakan pre-test singkat (10 soal). Skornya dibandingkan dengan
          post-test untuk melihat perkembangan kemampuanmu memeriksa referensi.
        </p>
        <Link
          href="/tes/pre"
          className="mt-5 inline-block rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Mulai Pre-test
        </Link>
      </section>
    );
  }

  return <CheckForm />;
}

export default function CekPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-zinc-900 sm:text-3xl">Periksa Daftar Pustaka</h1>
        <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
          Tempel daftar pustaka (APA 7 atau IEEE). Pisahkan tiap referensi dengan baris baru, baris
          kosong, atau nomor [1] / 1.
        </p>
      </header>
      <Suspense fallback={<p className="text-sm text-zinc-500">Memuat...</p>}>
        <CekContent />
      </Suspense>
    </main>
  );
}
