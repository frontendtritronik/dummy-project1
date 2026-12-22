import { useState } from 'react';
import type { UserProfileCardProps } from './types';

export function UserProfileCard({
  user,
  onEdit,
  onDeactivate,
}: UserProfileCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article>
      <h2>{user.fullName}</h2>
      <p>{user.email}</p>
      <span>{user.isActive ? 'Active Account' : 'Inactive Account'}</span>

      <button
        type="button"
        onClick={() => setShowDetails((prev) => !prev)}
      >
        {showDetails ? 'Hide Details' : 'Show Details'}
      </button>

      {showDetails && <p>{user.department}</p>}

      {onEdit && (
        <button type="button" onClick={() => onEdit(user.id)}>
          Edit User
        </button>
      )}

      {user.isActive && onDeactivate && (
        <button type="button" onClick={() => onDeactivate(user.id)}>
          Deactivate
        </button>
      )}
    </article>
  );
}
