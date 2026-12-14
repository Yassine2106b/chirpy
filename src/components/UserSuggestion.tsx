import type { User } from "../types";
import { Avatar } from "./Avatar";
import "./UserSuggestion.css";

interface UserSuggestionProps {
  user: User;
}

export function UserSuggestion({ user }: UserSuggestionProps) {
  return (
    <li className="user-suggestion">
      <div className="user-suggestion__info">
        <Avatar user={user} size={40} />
        <div className="user-suggestion__text">
          <strong className="user-suggestion__name">{user.displayName}</strong>
          <span className="user-suggestion__username">@{user.username}</span>
        </div>
      </div>
      <button type="button" className="user-suggestion__follow">
        Suivre
      </button>
    </li>
  );
}
