"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthFormState } from "@/app/actions/auth";

interface AuthFormProps {
  mode: "login" | "register";
  action: (prevState: AuthFormState, formData: FormData) => Promise<AuthFormState>;
}

const INITIAL_STATE: AuthFormState = {};

/** Shared client form for /masuk and /daftar. */
export function AuthForm({ mode, action }: AuthFormProps) {
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE);
  const isRegister = mode === "register";

  return (
    <div className="lembar mx-auto w-full max-w-md p-6 sm:p-8">
      <h1 className="judul">
        {isRegister ? "Daftar akun" : "Masuk ke CekRef"}
      </h1>
      <p className="mt-2 leading-relaxed">
        {isRegister
          ? "Cukup gunakan email dan password. Kami tidak menyimpan nama lengkap atau NIM."
          : "Masuk untuk mengerjakan pre-test, post-test, dan melihat riwayat pengecekan."}
      </p>

      {state.error && (
        <div role="alert" className="galat mt-4">
          {state.error}
        </div>
      )}

      <form action={formAction} className="mt-6 space-y-5">
        <div>
          <label htmlFor="email" className="block font-bold text-tinta">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="nama@contoh.ac.id"
            className="isian"
          />
        </div>

        <div>
          <label htmlFor="password" className="block font-bold text-tinta">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete={isRegister ? "new-password" : "current-password"}
            className="isian"
          />
          {isRegister && (
            <p className="mt-1 text-sm text-abu">Minimal 8 karakter.</p>
          )}
        </div>

        {isRegister && (
          <div>
            <label htmlFor="confirmPassword" className="block font-bold text-tinta">
              Ulangi password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              className="isian"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="btn-utama w-full py-2.5"
        >
          {pending
            ? isRegister
              ? "Mendaftarkan..."
              : "Memproses..."
            : isRegister
              ? "Daftar"
              : "Masuk"}
        </button>
      </form>

      <p className="mt-6 text-center">
        {isRegister ? (
          <>
            Sudah punya akun?{" "}
            <Link href="/masuk" className="tautan">
              Masuk
            </Link>
          </>
        ) : (
          <>
            Belum punya akun?{" "}
            <Link href="/daftar" className="tautan">
              Daftar
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
