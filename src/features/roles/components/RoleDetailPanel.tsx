import { Button } from '@/components/ui/button';
import { useSessionStore } from '@/stores/session.store';
import {
  useRoleAssignedUsersQuery,
  useRoleDetailQuery,
} from '../api/roles.queries';
import { RoleStatusBadge } from './RoleStatusBadge';

export interface RoleDetailPanelProps {
  roleId: string;
}

export function RoleDetailPanel({ roleId }: RoleDetailPanelProps) {
  const currentUser = useSessionStore((state) => state.currentUser);
  const selectRole = useSessionStore((state) => state.selectRole);

  const detailQuery = useRoleDetailQuery(roleId);
  const usersQuery = useRoleAssignedUsersQuery(roleId, {
    enabled: Boolean(detailQuery.data),
  });

  if (detailQuery.isLoading) {
    return <p>Loading role details...</p>;
  }

  if (detailQuery.isError) {
    return (
      <div>
        <p>Unable to load role details.</p>
        <Button type="button" onClick={() => void detailQuery.refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  const role = detailQuery.data;
  if (!role) {
    return <p>Role not found.</p>;
  }

  return (
    <section aria-label="Role details">
      <header>
        <h2>{role.name}</h2>
        <RoleStatusBadge status={role.status} showDot />
        <p>{role.description}</p>
        <small>{currentUser}</small>
      </header>

      <div>
        <h3>Assigned Users</h3>
        {usersQuery.isLoading && <p>Loading assigned users...</p>}
        {usersQuery.data && usersQuery.data.length === 0 && (
          <p>No users assigned to this role.</p>
        )}
        {usersQuery.data && usersQuery.data.length > 0 && (
          <ul>
            {usersQuery.data.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </div>

      <Button type="button" variant="outline" onClick={() => selectRole(null)}>
        Clear Selection
      </Button>
    </section>
  );
}
