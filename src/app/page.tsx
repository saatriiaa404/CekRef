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
      <section className="mx-auto max-w-5xl px-4">
        <div className="lembar max-w-2xl p-6">
          <h2 className="subjudul">Kerjakan pre-test dulu</h2>
          <p className="mt-2 leading-relaxed">
            Sebelum memakai CekRef, kerjakan pre-test singkat (10 soal). Skornya dibandingkan dengan
            post-test untuk melihat perkembangan kemampuanmu memeriksa referensi.
          </p>
          <Link href="/tes/pre" className="btn-utama mt-5">
            Mulai Pre-test
          </Link>
        </div>
      </section>
    );
  }

  return <CheckForm />;
}

export default function CekPage() {
  return (
    <main className="pb-16">
      <header className="mx-auto max-w-5xl px-4 pt-8 pb-6 sm:pt-12">
        <h1 className="text-6xl leading-none font-bold tracking-tight text-marun sm:text-8xl">
          <span aria-hidden="true">
            cekref
            <sup className="relative -top-1 ml-1 align-top text-2xl text-mustard sm:-top-2 sm:text-3xl">[1]</sup>
          </span>
          <span className="sr-only">CekRef: periksa daftar pustaka</span>
        </h1>
        <p className="mt-5 max-w-[68ch] leading-relaxed">
          Tempel daftar pustaka (APA 7 atau IEEE). Pisahkan tiap referensi dengan baris baru, baris
          kosong, atau nomor [1] / 1.
        </p>
      </header>
      <Suspense fallback={<p className="mx-auto max-w-5xl px-4 text-sm text-abu">Memuat...</p>}>
        <CekContent />
      </Suspense>
    </main>
  );
}
