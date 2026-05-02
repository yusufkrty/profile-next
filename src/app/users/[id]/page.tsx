import type { User, UserStats } from "@/lib/types";
import { getBaseUrl } from "@/lib/serverUrl";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { StatsBlock } from "@/components/profile/StatsBlock";
import { PostsFeed } from "@/components/profile/PostsFeed";
import { BackToHomeLink } from "@/components/profile/BackToHomeLink";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page?: string }>;
};

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    const data: unknown = await res.json().catch(() => ({}));
    const message =
      typeof data === "object" &&
      data &&
      "message" in data &&
      typeof (data as { message: unknown }).message === "string"
        ? (data as { message: string }).message
        : `İstek başarısız: ${res.status}`;
    throw new Error(message);
  }
  return (await res.json()) as T;
}

export default async function UserProfilePage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  const sp = await searchParams;
  const initialPage = Math.max(1, Number(sp.page ?? "1") || 1);

  const baseUrl = await getBaseUrl();
  let user: User;
  let stats: UserStats;

  try {
    [user, stats] = await Promise.all([
      fetchJson<User>(`${baseUrl}/api/users/${id}`),
      fetchJson<UserStats>(`${baseUrl}/api/users/${id}/stats`),
    ]);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return (
      <div className="flex-1 bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
        <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
          <div className="mb-4">
            <BackToHomeLink />
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            <div className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
              Profil yüklenemedi
            </div>
            <p className="mt-2 leading-6">{message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-4">
          <BackToHomeLink />
        </div>
        <div className="rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="p-4 sm:p-6 lg:p-8">
            <ProfileHeader user={user} />
            <div className="mt-6">
              <StatsBlock stats={stats} />
            </div>
          </div>
          <div className="border-t border-zinc-200 dark:border-zinc-800">
            <PostsFeed userId={id} initialPage={initialPage} />
          </div>
        </div>
      </div>
    </div>
  );
}
