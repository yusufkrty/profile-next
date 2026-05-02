import type { UserStats } from "@/lib/types";
import { formatCompactNumber } from "@/lib/format";

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400">{label}</div>
      <div className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        {formatCompactNumber(value)}
      </div>
    </div>
  );
}

export function StatsBlock({ stats }: { stats: UserStats }) {
  return (
    <div className="grid grid-cols-3 gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-black/40 sm:gap-6 sm:p-5">
      <Stat label="Takipçi" value={stats.followerCount} />
      <Stat label="Takip edilen" value={stats.followingCount} />
      <Stat label="Paylaşım" value={stats.postCount} />
    </div>
  );
}
