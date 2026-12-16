export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

export type SortMode = "recent" | "popular";

interface PostBase {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  comments: number;
  likedByMe: boolean;
}

export interface TextPost extends PostBase {
  kind: "text";
}

export interface ImagePost extends PostBase {
  kind: "image";
  imageUrl: string;
  imageAlt: string;
}

export type Post = TextPost | ImagePost;

export interface ApiUser {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  createdAt: string;
}

export interface ApiPost {
  id: string;
  author: ApiUser;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
}
