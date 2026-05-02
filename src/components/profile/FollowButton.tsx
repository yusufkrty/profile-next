"use client";

import { useOptimistic, useState, useTransition } from "react";
import { useToast } from "@/components/ui/ToastProvider";

type Props = {
  userId: string;
  initialIsFollowing: boolean;
};

type FollowResponse = { isFollowing: boolean };

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function FollowButton({ userId, initialIsFollowing }: Props) {
  const [baseIsFollowing, setBaseIsFollowing] =
    useState<boolean>(initialIsFollowing);
  const [optimisticIsFollowing, toggleOptimistic] = useOptimistic(
    baseIsFollowing,
    (state: boolean) => !state,
  );
  const [isPending, startTransition] = useTransition();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const showToast = useToast();

  const label = optimisticIsFollowing ? "Takibi bırak" : "Takip et";
  const disabled = isPending || isSubmitting;

  return (
    <div className="flex flex-col items-stretch gap-2">
      <button
        type="button"
        aria-label={label}
        aria-busy={disabled}
        disabled={disabled}
        onClick={() => {
          if (disabled) return;
          setIsSubmitting(true);
          const before = baseIsFollowing;
          setError(null);

          // React 19: optimistic updates must happen inside a transition or action.
          startTransition(() => {
            toggleOptimistic(null);
          });

          (async () => {
            try {
              const startedAt = performance.now();
              const res = await fetch(`/api/users/${userId}/follow`, {
                method: "POST",
              });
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
              const data = (await res.json()) as FollowResponse;
              const elapsed = performance.now() - startedAt;
              const minPendingMs = 650;
              if (elapsed < minPendingMs) await sleep(minPendingMs - elapsed);

              startTransition(() => {
                setBaseIsFollowing(data.isFollowing);
              });
              showToast(
                data.isFollowing
                  ? "Bu kullanıcıyı takip ediyorsunuz."
                  : "Takibi bıraktınız.",
              );
            } catch (err) {
              startTransition(() => {
                setBaseIsFollowing(before);
              });
              setError(err instanceof Error ? err.message : "Bilinmeyen hata");
            } finally {
              setIsSubmitting(false);
            }
          })();
        }}
        className={[
          "inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold",
          "transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-300 ease-out",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2",
          "ring-offset-white dark:ring-offset-zinc-950",
          disabled
            ? "cursor-not-allowed opacity-60 shadow-none"
            : "hover:shadow-sm active:scale-[0.98]",
          optimisticIsFollowing
            ? "border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
            : "bg-zinc-900 text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white",
        ].join(" ")}
      >
        <span
          className={[
            "inline-flex items-center gap-2",
            disabled ? "opacity-90" : "",
          ].join(" ")}
        >
          {disabled ? (
            <span
              aria-hidden
              className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
            />
          ) : null}
          <span>{disabled ? "Güncelleniyor..." : label}</span>
        </span>
      </button>

      {error ? (
        <div
          role="alert"
          className="text-xs leading-5 text-red-600 dark:text-red-400"
        >
          {error}
        </div>
      ) : null}
    </div>
  );
}
