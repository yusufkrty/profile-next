export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  isVerified: boolean;
  createdAt: string; // ISO 8601
  isFollowing: boolean;
}

export interface Post {
  id: string;
  content: string;
  imageUrl?: string;
  likeCount: number;
  commentCount: number;
  createdAt: string; // ISO 8601
}

export interface UserStats {
  followerCount: number;
  followingCount: number;
  postCount: number;
}

export interface PaginatedPosts {
  page: number;
  limit: number;
  total: number;
  items: Post[];
}
