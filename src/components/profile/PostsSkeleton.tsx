function Shimmer({ className }: { className: string }) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-xl bg-zinc-200/70 dark:bg-zinc-800/60",
        "before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.4s_infinite]",
        "before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent dark:before:via-white/10",
        className,
      ].join(" ")}
    />
  );
}

export function PostsSkeleton({ compact = false }: { compact?: boolean }) {
  const count = compact ? 1 : 3;
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex items-center justify-between gap-3">
            <Shimmer className="h-3 w-10" />
            <div className="flex gap-2">
              <Shimmer className="h-3 w-12" />
              <Shimmer className="h-3 w-12" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Shimmer className="h-3 w-full" />
            <Shimmer className="h-3 w-11/12" />
            <Shimmer className="h-3 w-9/12" />
          </div>
        </div>
      ))}
    </div>
  );
}
