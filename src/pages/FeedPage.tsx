import { useMemo, useState } from "react";
import { Feed } from "../components/Feed";
import { FeedToolbar } from "../components/FeedToolbar";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { NewPostForm } from "../components/NewPostForm";
import { WhoToFollow } from "../components/WhoToFollow";
import { useAuth } from "../context/AuthContext";
import { useCreatePost } from "../hooks/useCreatePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleLike } from "../hooks/useToggleLike";
import type { SortMode, User } from "../types";

export function FeedPage() {
  const { user: me } = useAuth();
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followedIds, setFollowedIds] = useState<string[]>([]);
  const postsQuery = usePosts();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();

  const posts = postsQuery.data ?? [];
  const suggestions = useMemo(() => {
    const authors = new Map<string, User>();
    for (const post of postsQuery.data ?? []) authors.set(post.author.id, post.author);
    return [...authors.values()].filter((user) => user.id !== me?.id);
  }, [postsQuery.data, me?.id]);

  function toggleFollow(userId: string) {
    setFollowedIds((previous) =>
      previous.includes(userId)
        ? previous.filter((id) => id !== userId)
        : [...previous, userId],
    );
  }

  const normalizedQuery = query.trim().toLowerCase();
  const visiblePosts = posts
    .filter((post) => post.content.toLowerCase().includes(normalizedQuery))
    .toSorted((a, b) =>
      sortMode === "popular"
        ? b.likes - a.likes
        : b.createdAt.localeCompare(a.createdAt),
    );

  if (postsQuery.isPending) {
    return <main className="app-state" aria-live="polite">Chargement du fil…</main>;
  }

  if (postsQuery.isError) {
    return (
      <main className="app-state" role="alert">
        <h1>Impossible de charger Chirpy</h1>
        <p>{postsQuery.error.message}</p>
        <button className="btn btn--primary" type="button" onClick={() => void postsQuery.refetch()}>
          Réessayer
        </button>
      </main>
    );
  }

  return (
    <Layout
      header={<Header />}
      sidebar={
        <WhoToFollow
          users={suggestions}
          followedIds={followedIds}
          onToggleFollow={toggleFollow}
          followingCount={followedIds.length}
        />
      }
    >
      <NewPostForm
        onCreate={(content) => createPost.mutateAsync(content).then(() => undefined)}
        isPending={createPost.isPending}
        error={createPost.error?.message ?? null}
      />
      {toggleLike.isError && (
        <p role="alert" className="mutation-error">{toggleLike.error.message}</p>
      )}
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortModeChange={setSortMode}
      />
      <Feed
        posts={visiblePosts}
        currentUserId={me?.id ?? ""}
        onToggleLike={(postId) => toggleLike.mutate(postId)}
        onDelete={() => undefined}
        searchQuery={query}
      />
    </Layout>
  );
}