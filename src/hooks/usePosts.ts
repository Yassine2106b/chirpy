import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { ApiPost, Post } from "../types";

function toPost(post: ApiPost): Post {
  return {
    id: post.id,
    kind: "text",
    author: {
      id: post.author.id,
      username: post.author.username,
      displayName: post.author.displayName,
      avatarUrl: "",
      bio: post.author.bio,
    },
    content: post.content,
    createdAt: post.createdAt,
    likes: post.likes,
    comments: 0,
    likedByMe: post.likedByMe,
  };
}

export function usePosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: async ({ signal }): Promise<Post[]> => {
      const response = await apiFetch("/posts", { signal });
      const posts = (await response.json()) as ApiPost[];
      return posts.map(toPost);
    },
  });
}
