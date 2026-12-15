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
        <span className="post-card__name">{author.displayName}</span>
        <span className="post-card__sub">
          @{author.username} ·{" "}
          <time dateTime={createdAt} title={fullDate}>
            {relativeDate}
          </time>
        </span>
      </div>
    </div>
  );
}
