import type { Post } from "@/lib/types";
import Image from "next/image";

function timeAgo(iso: string): string {
  const now = Date.now();
  const then = new Date(iso).getTime();
  const diffSec = Math.max(0, Math.floor((now - then) / 1000));
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffDay > 0) return `${diffDay}g`;
  if (diffHour > 0) return `${diffHour}s`;
  if (diffMin > 0) return `${diffMin}d`;
  return "şimdi";
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 text-xs text-zinc-600 dark:text-zinc-400">
          <time dateTime={post.createdAt}>{timeAgo(post.createdAt)}</time>
          <div className="flex items-center gap-3">
            <span aria-label="Beğeni sayısı">♥ {post.likeCount}</span>
            <span aria-label="Yorum sayısı">💬 {post.commentCount}</span>
          </div>
        </div>

        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-zinc-900 dark:text-zinc-100">
          {post.content}
        </p>
      </div>

      {post.imageUrl ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-t border-zinc-200 dark:border-zinc-800">
          <Image
            src={post.imageUrl}
            alt="Post görseli"
            fill
            sizes="(min-width: 1024px) 832px, 100vw"
            className="object-cover"
            loading="lazy"
          />
        </div>
      ) : null}
    </article>
  );
}
