# Nsosyal — Frontend Teknik Case (Next.js)

Bu proje, mock API üzerinden veri çekerek bir **kullanıcı profil sayfası** (profil bilgileri + istatistikler + post listesi) geliştirir.

## Çalıştırma

- **Geliştirme**: `npm run dev`
- **Build**: `npm run build`
- **Test**: `npm test`

Varsayılan olarak `http://localhost:3000` üzerinde ayağa kalkar.

## Demo Sayfaları

- `/` ana sayfadan örnek profillere gidebilirsiniz:
  - `/users/u1` — post’ları olan kullanıcı
  - `/users/u2` — empty state (post yok)
  - `/users/u3` — bulunmayan kullanıcı

## Mock API Endpoint’leri

Uçlar Next.js App Router route handler’ları ile simüle edilmiştir:

- `GET /api/users/:id` — profil bilgisi (mock)  
  - **Not**: örnek modelde olmayan `isFollowing` alanı, follow butonunun initial state’i için eklenmiştir.
- `GET /api/users/:id/stats` — follower / following / post sayıları
- `GET /api/users/:id/posts?page=1&limit=10` — sayfalı post listesi
- `POST /api/users/:id/follow` — follow/unfollow toggle (in-memory)

Mock katmanı:

- `src/lib/mockData.ts` — gerçekçi seed data
- `src/lib/mockApi.ts` — gecikme, düşük olasılıklı hata simülasyonu, follow state

## Sayfa ve Component Yapısı

- `src/app/users/[id]/page.tsx`  
  - **Server Component**: kullanıcı + istatistikleri server’da `fetch` ile çeker.
- `src/components/profile/ProfileHeader.tsx`  
  - avatar, ad, bio, doğrulama rozeti + `FollowButton`
- `src/components/profile/FollowButton.tsx`  
  - **Client Component** + **optimistic UI** (request tamamlanmadan state toggle)
- `src/components/profile/StatsBlock.tsx`  
  - takipçi/takip edilen/post sayıları
- `src/components/profile/PostsFeed.tsx`  
  - **Client Component**: post’ları `/api/.../posts` üzerinden çeker  
  - infinite scroll (IntersectionObserver)  
  - loading/error/empty state yönetimi  
  - bonus: URL tabanlı state (`?page=`) ile senkron

## Teknik Notlar ve Trade-off’lar

- **App Router ayrımı**: profile sayfasında “üst bilgiler” server’da, “feed ve follow” client’ta.  
- **Cache stratejisi**: mock data dinamik olduğu için `cache: "no-store"` kullanıldı.
- **Follow state**: backend olmadığı için follow durumu **in-memory** map ile tutulur (restart ile sıfırlanır).
- **Hata simülasyonu**: mock API katmanında küçük bir olasılıkla hata fırlatılır; UI’da retry akışını görmek için.

## Testler

Vitest + React Testing Library ile 2 component test edilmiştir:

- `src/components/profile/FollowButton.test.tsx`
- `src/components/profile/StatsBlock.test.tsx`

## Küçük Bonuslar

- Skeleton loading (shimmer): `PostsSkeleton`
- `next/image` ile avatar ve post görseli optimizasyonu (remotePatterns: `images.unsplash.com`)
- URL-based pagination state: `PostsFeed` içinde `?page=`

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
