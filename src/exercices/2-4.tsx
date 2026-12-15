import { useState } from "react";
import type { Post } from "../types";

interface SearchablePostsProps {
  posts: Post[];
}

export function SearchablePosts({ posts }: SearchablePostsProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const results = posts.filter((p) =>
    p.content.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <label htmlFor="search-posts" className="sr-only">
        Rechercher des posts
      </label>
      <input
        id="search-posts"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {results.map((p) => (
          <li key={p.id}>{p.content}</li>
        ))}
      </ul>
    </>
  );
}
