import type { PaginatedPosts, User, UserStats } from "@/lib/types";
import { getSeededPosts, getSeededStats, getSeededUser } from "@/lib/mockData";

type FollowState = {
  isFollowing: boolean;
};

const FOLLOW_STATE_BY_USER_ID = new Map<string, FollowState>();

function ensureFollowState(userId: string): FollowState {
  const existing = FOLLOW_STATE_BY_USER_ID.get(userId);
  if (existing) return existing;
  const seeded: FollowState = { isFollowing: userId === "u1" ? false : true };
  FOLLOW_STATE_BY_USER_ID.set(userId, seeded);
  return seeded;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function maybeThrowRandomError(): void {
  // Low probability to exercise error states without being annoying.
  const r = Math.random();
  if (r < 0.02) {
    throw new Error("Mock API: Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.");
  }
}

export async function mockGetUser(userId: string): Promise<User> {
  await sleep(350 + Math.floor(Math.random() * 350));
  maybeThrowRandomError();

  const seeded = getSeededUser(userId);
  if (!seeded) throw new Error("Kullanıcı bulunamadı.");

  const { isFollowing } = ensureFollowState(userId);
  return { ...seeded, isFollowing };
}

export async function mockGetUserStats(userId: string): Promise<UserStats> {
  await sleep(250 + Math.floor(Math.random() * 250));
  maybeThrowRandomError();

  const base = getSeededStats(userId);
  if (!base) throw new Error("İstatistik bulunamadı.");

  // Keep stats realistic: followerCount slightly changes based on follow state.
  const { isFollowing } = ensureFollowState(userId);
  const followerCount = base.followerCount + (isFollowing ? 1 : 0);

  return { ...base, followerCount };
}

export async function mockGetUserPosts(
  userId: string,
  page: number,
  limit: number
): Promise<PaginatedPosts> {
  await sleep(450 + Math.floor(Math.random() * 300));
  maybeThrowRandomError();

  const all = getSeededPosts(userId);
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safeLimit =
    Number.isFinite(limit) && limit > 0 ? Math.min(50, Math.floor(limit)) : 10;

  const start = (safePage - 1) * safeLimit;
  const end = start + safeLimit;

  return {
    page: safePage,
    limit: safeLimit,
    total: all.length,
    items: all.slice(start, end),
  };
}

export async function mockToggleFollow(userId: string): Promise<{ isFollowing: boolean }> {
  await sleep(250 + Math.floor(Math.random() * 300));
  maybeThrowRandomError();

  const seeded = getSeededUser(userId);
  if (!seeded) throw new Error("Kullanıcı bulunamadı.");

  const state = ensureFollowState(userId);
  state.isFollowing = !state.isFollowing;
  return { isFollowing: state.isFollowing };
}
