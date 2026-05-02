import type { Post, User, UserStats } from "@/lib/types";

type SeededUser = Omit<User, "isFollowing">;

const USERS: SeededUser[] = [
  {
    id: "u1",
    username: "yusufk",
    displayName: "Yusuf Karatay",
    bio: "Frontend geliştirici. Next.js, TypeScript ve performans optimizasyonları üzerine çalışıyorum.",
    avatarUrl:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=256&h=256&q=80",
    isVerified: true,
    createdAt: "2023-08-14T10:12:11.000Z",
  },
  {
    id: "u2",
    username: "aysed",
    displayName: "Ayşe Demir",
    bio: "UI/UX, tasarım sistemleri ve erişilebilirlik.",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&h=256&q=80",
    isVerified: false,
    createdAt: "2024-02-03T07:22:55.000Z",
  },
];

function daysAgoIso(days: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString();
}

const POSTS_BY_USER: Record<string, Post[]> = {
  u1: Array.from({ length: 37 }).map((_, i) => {
    const hasImage = i % 5 === 0;
    return {
      id: `p_u1_${i + 1}`,
      content:
        i % 3 === 0
          ? `Bugün küçük bir performans notu: render maliyetini azaltmak için liste öğelerini memoize etmeyi unutmayın. (#${i + 1})`
          : `Next.js App Router ile profil sayfası geliştiriyorum. Mock API + optimistic UI çok keyifli. (#${i + 1})`,
      imageUrl: hasImage
        ? "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80"
        : undefined,
      likeCount: 10 + ((i * 17) % 230),
      commentCount: (i * 7) % 42,
      createdAt: daysAgoIso(i),
    } satisfies Post;
  }),
  u2: [],
};

const BASE_STATS: Record<string, UserStats> = {
  u1: { followerCount: 12840, followingCount: 312, postCount: POSTS_BY_USER.u1.length },
  u2: { followerCount: 540, followingCount: 802, postCount: POSTS_BY_USER.u2.length },
};

export function getSeededUser(id: string): SeededUser | null {
  return USERS.find((u) => u.id === id) ?? null;
}

export function getSeededStats(id: string): UserStats | null {
  return BASE_STATS[id] ?? null;
}

export function getSeededPosts(id: string): Post[] {
  return POSTS_BY_USER[id] ?? [];
}
