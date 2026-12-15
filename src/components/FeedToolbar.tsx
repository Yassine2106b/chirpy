import type { SortMode } from "../types";
import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  sortMode: SortMode;
  onSortModeChange: (mode: SortMode) => void;
}

export function FeedToolbar({
  query,
  onQueryChange,
  sortMode,
  onSortModeChange,
}: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label htmlFor="feed-search" className="sr-only">
        Rechercher dans le fil
      </label>
      <input
        id="feed-search"
        type="search"
        className="feed-toolbar__search"
        placeholder="Rechercher dans le fil…"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <div className="segmented" role="group" aria-label="Trier les posts">
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sortMode === "recent"}
          onClick={() => onSortModeChange("recent")}
        >
          Récents
        </button>
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sortMode === "popular"}
          onClick={() => onSortModeChange("popular")}
        >
          Populaires
        </button>
      </div>
    </div>
  );
}
