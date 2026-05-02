import type { User } from "@/lib/types";
import Image from "next/image";
import { formatDateTR } from "@/lib/format";
import { FollowButton } from "@/components/profile/FollowButton";

export function ProfileHeader({ user }: { user: User }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-4">
        <div className="relative h-16 w-16 overflow-hidden rounded-2xl ring-1 ring-zinc-200 dark:ring-zinc-800 sm:h-20 sm:w-20">
          <Image
            src={user.avatarUrl}
            alt={`${user.displayName} avatar`}
            fill
            sizes="80px"
            className="object-cover"
            priority
          />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <div className="truncate text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl">
              {user.displayName}
            </div>
            {user.isVerified ? (
              <span className="inline-flex items-center rounded-full bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700 ring-1 ring-sky-200 dark:bg-sky-950 dark:text-sky-200 dark:ring-sky-900">
                Doğrulanmış
              </span>
            ) : null}
          </div>

          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            @{user.username} · {formatDateTR(user.createdAt)} tarihinde katıldı
          </div>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-800 dark:text-zinc-200">
            {user.bio}
          </p>
        </div>
      </div>

      <div className="sm:pt-1">
        <FollowButton userId={user.id} initialIsFollowing={user.isFollowing} />
      </div>
    </div>
  );
}
