import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="w-full max-w-xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Profil sayfası demo
          </h1>
          <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            Mock API üzerinden kullanıcı profilini, istatistikleri ve post’ları
            gösterir.
          </p>

          <div className="mt-6 grid gap-3">
            <Link
              href="/users/u1"
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-black/40 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              u1 — Post’ları olan kullanıcı
            </Link>
            <Link
              href="/users/u2"
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-black/40 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              u2 — Empty state (post yok)
            </Link>
            <Link
              href="/users/u3"
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-black/40 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              u3 — Kayıt bulunamayan kullanıcı
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
