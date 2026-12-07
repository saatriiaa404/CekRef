import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import { getCurrentUser } from "@/lib/session";
import { NavLinks } from "./NavLinks";

const BRAND = "text-2xl font-bold tracking-tight text-marun";

/** Renders the shared top navigation bar and DEMO_MODE notice. */
export async function Navbar() {
  const user = await getCurrentUser();
  const isDemoMode = (process.env.DEMO_MODE ?? "").trim().toLowerCase() === "true";

  return (
    <header>
      <div className="mx-auto flex max-w-5xl flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-4 py-4">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <Link href="/" className={BRAND}>
            cekref
          </Link>
          <NavLinks showAdmin={user?.role === "admin"} />
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          {user ? (
            <>
              <span className="hidden text-abu sm:inline">{user.email}</span>
              <form action={logoutAction}>
                <button type="submit" className="btn-garis text-sm">
                  Keluar
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/masuk" className="btn-garis text-sm">
                Masuk
              </Link>
              <Link href="/daftar" className="btn-utama py-1.5 text-sm">
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>

      {isDemoMode && (
        <p className="border-y-[1.5px] border-dashed border-garis px-4 py-1.5 text-center text-sm text-abu">
          Mode demo: data dibaca dari cache, tanpa internet.
        </p>
      )}
    </header>
  );
}

/** Static fallback shown while the session cookie is read on the server. */
export function NavbarFallback() {
  return (
    <header>
      <div className="mx-auto flex max-w-5xl items-baseline justify-between px-4 py-4">
        <span className={BRAND}>cekref</span>
        <span className="text-sm text-abu">Memuat menu...</span>
      </div>
    </header>
  );
}
