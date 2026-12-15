import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  currentUserId: string;
  onToggleLike: (postId: string) => void;
  onDelete: (postId: string) => void;
  searchQuery?: string;
}

export function Feed({
  posts,
  currentUserId,
  onToggleLike,
  onDelete,
  searchQuery = "",
}: FeedProps) {
  if (posts.length === 0) {
    const trimmedQuery = searchQuery.trim();
    const emptyMessage = trimmedQuery
      ? `Aucun post ne contient « ${trimmedQuery} »`
      : "Aucun post pour l'instant";

    return (
      <section className="feed-empty" aria-label="Fil d'actualité">
        <p className="feed-empty__title">{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onToggleLike={() => onToggleLike(post.id)}
          onDelete={
            post.author.id === currentUserId
              ? () => onDelete(post.id)
              : undefined
          }
        />
      ))}
    </section>
  );
}
