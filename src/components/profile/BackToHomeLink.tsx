import Link from "next/link";

export function BackToHomeLink() {
  return (
    <Link
      href="/"
      aria-label="Ana sayfaya dön"
      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 dark:focus-visible:ring-offset-zinc-950"
    >
      <span aria-hidden className="text-base leading-none">
        ←
      </span>
      <span>Ana sayfaya dön</span>
    </Link>
  );
}
