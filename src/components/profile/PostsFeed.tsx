"use client";

import type { PaginatedPosts, Post } from "@/lib/types";
import { useEffect, useMemo, useRef, useState } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { PostCard } from "@/components/profile/PostCard";
import { PostsSkeleton } from "@/components/profile/PostsSkeleton";

type Props = {
  userId: string;
  initialPage: number;
};

function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : "Bilinmeyen hata";
}

export function PostsFeed({ userId, initialPage }: Props) {
  const [items, setItems] = useState<Post[]>([]);
  const [page, setPage] = useState<number>(initialPage);
  const [limit] = useState<number>(10);
  const [total, setTotal] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const inFlightRef = useRef<boolean>(false);

  const hasMore = useMemo(() => {
    if (total === null) return true;
    return items.length < total;
  }, [items.length, total]);

  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    rootMargin: "400px",
    threshold: 0,
  });

  async function load(targetPage: number, mode: "replace" | "append") {
    if (inFlightRef.current) return;
    inFlightRef.current = true;

    const isFirst = mode === "replace";
    setError(null);
    setIsLoading(isFirst);
    setIsLoadingMore(!isFirst);

    try {
      const res = await fetch(
        `/api/users/${userId}/posts?page=${encodeURIComponent(String(targetPage))}&limit=${encodeURIComponent(
          String(limit)
        )}`,
        { method: "GET" }
      );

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

      const data = (await res.json()) as PaginatedPosts;
      setTotal(data.total);

      // If API returns empty items for a page > 1, treat it as "no more"
      // and don't wipe already loaded posts.
      if (data.items.length === 0 && targetPage > 1) {
        setPage((p) => p); // keep current
        return;
      }

      setPage(data.page);
      setItems((prev) => (mode === "append" ? [...prev, ...data.items] : data.items));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
      inFlightRef.current = false;
    }
  }

  // Initial load + URL sync
  useEffect(() => {
    void load(initialPage, "replace");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, initialPage]);

  useEffect(() => {
    // Keep URL in sync without triggering App Router navigation.
    // This prevents "jump to top" / remount issues during infinite scroll.
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(page));
    window.history.replaceState(null, "", url.toString());
  }, [page]);

  // Infinite scroll
  useEffect(() => {
    if (!isIntersecting) return;
    if (isLoading || isLoadingMore) return;
    if (!hasMore) return;
    void load(page + 1, "append");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isIntersecting, hasMore, isLoading, isLoadingMore, page, userId]);

  return (
    <section className="p-4 sm:p-6 lg:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
          Paylaşımlar
        </h2>
        <div className="text-xs text-zinc-600 dark:text-zinc-400">
          {total === null ? "—" : `${items.length}/${total}`}
        </div>
      </div>

      {isLoading ? (
        <div className="mt-4">
          <PostsSkeleton />
        </div>
      ) : error ? (
        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-950 dark:bg-red-950/30 dark:text-red-200">
          <div className="font-semibold">Post’lar yüklenemedi</div>
          <p className="mt-1 leading-6">{error}</p>
          <button
            type="button"
            onClick={() => void load(page, "replace")}
            className="mt-3 inline-flex h-9 items-center justify-center rounded-xl bg-zinc-900 px-3 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white"
          >
            Tekrar dene
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center text-sm text-zinc-700 dark:border-zinc-800 dark:bg-black/40 dark:text-zinc-300">
          <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
            Henüz paylaşım yok
          </div>
          <p className="mt-2 leading-6">
            Bu kullanıcı henüz bir gönderi paylaşmamış. Daha sonra tekrar kontrol et.
          </p>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-4">
          {items.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          {isLoadingMore ? <PostsSkeleton compact /> : null}
          <div ref={ref} aria-hidden className="h-1" />
          {!hasMore ? (
            <div className="pt-2 text-center text-xs text-zinc-500 dark:text-zinc-400">
              Hepsi bu kadar.
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
