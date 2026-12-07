import { redirect } from "next/navigation";
import { Suspense } from "react";
import { loginAction } from "@/app/actions/auth";
import { AuthForm } from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/session";

async function LoginContent() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/");
  }
  return <AuthForm mode="login" action={loginAction} />;
}

export default function MasukPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <Suspense
        fallback={
          <div className="lembar mx-auto max-w-md p-6 text-sm text-abu">
            Memuat halaman masuk...
          </div>
        }
      >
        <LoginContent />
      </Suspense>
    </main>
  );
}
