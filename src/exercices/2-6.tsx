interface BadgeProps {
  count: number;
}

function Badge({ count }: BadgeProps) {
  return <span className="badge">{count}</span>;
}

interface NotificationBadgeProps {
  count: number;
}

export function NotificationBadge({ count }: NotificationBadgeProps) {
  return <div>{count > 0 && <Badge count={count} />}</div>;
}
