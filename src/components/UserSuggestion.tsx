import { Link } from "react-router";
import type { User } from "../types";
import { Avatar } from "./Avatar";
import "./UserSuggestion.css";

interface UserSuggestionProps {
  user: User;
  isFollowed: boolean;
  onToggleFollow: () => void;
}

export function UserSuggestion({
  user,
  isFollowed,
  onToggleFollow,
}: UserSuggestionProps) {
  return (
    <li className="user-suggestion">
      <Avatar user={user} size={40} />
      <div className="user-suggestion__meta">
        <Link to={`/profile/${user.username}`} className="user-suggestion__name">
          {user.displayName}
        </Link>
        <Link to={`/profile/${user.username}`} className="user-suggestion__username">
          @{user.username}
        </Link>
      </div>
      <button
        type="button"
        className="btn btn--outline btn--sm"
        aria-pressed={isFollowed}
        onClick={onToggleFollow}
      >
        {isFollowed ? "Suivi" : "Suivre"}
      </button>
    </li>
  );
}
