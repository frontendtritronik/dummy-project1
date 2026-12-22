export interface RoleStatusBadgeProps {
  status: 'active' | 'inactive' | 'archived';
  showDot?: boolean;
}

export function RoleStatusBadge({
  status,
  showDot = false,
}: RoleStatusBadgeProps) {
  const label =
    status === 'active'
      ? 'Active'
      : status === 'inactive'
        ? 'Inactive'
        : 'Archived';

  return (
    <span data-status={status}>
      {showDot && <span aria-hidden="true">•</span>}
      {label}
    </span>
  );
}
