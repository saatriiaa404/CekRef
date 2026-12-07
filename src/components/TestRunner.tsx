"use client";

import { useActionState, useState } from "react";
import { submitTestAction, type TestFormState } from "@/app/actions/test";
import type { PublicTestQuestion, QuestionAnswer, TestKind } from "@/lib/test-scoring";

interface TestRunnerProps {
  kind: TestKind;
  questions: PublicTestQuestion[];
}

const INITIAL_STATE: TestFormState = {};

/** Interactive form displaying one reference per question with Asli / Bermasalah choices. */
export function TestRunner({ kind, questions }: TestRunnerProps) {
  const boundAction = submitTestAction.bind(null, kind);
  const [state, formAction, pending] = useActionState(boundAction, INITIAL_STATE);
  const [selected, setSelected] = useState<Record<string, QuestionAnswer>>({});

  const answeredCount = Object.keys(selected).length;
  const total = questions.length;
  const title = kind === "pre" ? "Pre-test Literasi Sitasi" : "Post-test Literasi Sitasi";

  const option = (questionId: string, answer: QuestionAnswer, text: string) => (
    <label className="flex cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-tinta px-4 py-1.5 font-bold text-tinta hover:bg-pita has-[:checked]:bg-mustard has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-marun">
      <input
        type="radio"
        name={`q_${questionId}`}
        value={answer}
        checked={selected[questionId] === answer}
        onChange={() => setSelected((prev) => ({ ...prev, [questionId]: answer }))}
        className="accent-marun"
      />
      <span>{text}</span>
    </label>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="judul">{title}</h1>
          <p className="mt-2 max-w-[64ch] leading-relaxed">
            Untuk setiap referensi di bawah, tentukan apakah referensi tersebut{" "}
            <span className="font-bold text-tinta">Asli</span> atau{" "}
            <span className="font-bold text-tinta">Bermasalah</span>.
          </p>
        </div>
        <p aria-live="polite" className="text-lg font-bold text-tinta">
          Terjawab: {answeredCount} / {total}
        </p>
      </div>

      {state.error && (
        <div role="alert" className="galat">
          {state.error}
        </div>
      )}

      <form action={formAction} className="border-t-2 border-tinta">
        {questions.map((question, index) => (
          <fieldset key={question.id} className="border-b border-dotted border-garis py-6">
            <legend className="sr-only">
              Soal {index + 1} dari {total}
            </legend>
            <p aria-hidden="true" className="font-bold text-abu">
              Soal {index + 1} dari {total}
            </p>
            <p className="lembar mt-3 p-4 text-[0.9375rem] leading-relaxed text-tinta">{question.reference}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {option(question.id, "real", "Asli")}
              {option(question.id, "problematic", "Bermasalah")}
            </div>
          </fieldset>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <p className="text-sm text-abu">Pastikan semua {total} soal sudah dipilih sebelum mengumpulkan.</p>
          <button type="submit" disabled={pending || answeredCount < total} className="btn-utama px-6 py-2.5">
            {pending ? "Menyimpan..." : "Kumpulkan"}
          </button>
        </div>
      </form>
    </div>
  );
}
