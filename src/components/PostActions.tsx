import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button" className="post-actions__btn">
        <span aria-hidden="true">♥</span>
        <span>{likes}</span>
      </button>
      <button type="button" className="post-actions__btn">
        <span aria-hidden="true">💬</span>
        <span>{comments}</span>
      </button>
    </footer>
  );
}
