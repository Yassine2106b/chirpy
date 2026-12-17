import { Link } from "react-router";
import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  const relativeDate = formatRelativeTime(createdAt);
  const fullDate = new Date(createdAt).toLocaleString("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="post-card__header">
      <Avatar user={author} />
      <div className="post-card__meta">
        <Link to={`/profile/${author.username}`} className="post-card__name">
          {author.displayName}
        </Link>
        <span className="post-card__sub">
          <Link to={`/profile/${author.username}`}>@{author.username}</Link> ·{" "}
          <time dateTime={createdAt} title={fullDate}>
            {relativeDate}
          </time>
        </span>
      </div>
    </div>
  );
}
