import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { useRolesListQuery } from '../api/roles.queries';
import { RoleStatusBadge } from '../components/RoleStatusBadge';

export function RolesListPage() {
  const navigate = useNavigate();
  const rolesQuery = useRolesListQuery();

  if (rolesQuery.isLoading) {
    return <p>Loading roles...</p>;
  }

  if (rolesQuery.isError) {
    return (
      <section>
        <p>Could not load roles.</p>
        <Button type="button" onClick={() => void rolesQuery.refetch()}>
          Retry
        </Button>
      </section>
    );
  }

  const roles = rolesQuery.data ?? [];

  return (
    <main>
      <header>
        <h1>Role Management</h1>
        <Button
          type="button"
          onClick={() => void navigate({ to: '/roles/add' })}
        >
          Add Role
        </Button>
      </header>

      {roles.length === 0 ? (
        <p>No roles available yet.</p>
      ) : (
        <ul>
          {roles.map((role) => (
            <li key={role.id}>
              <span>{role.name}</span>
              <RoleStatusBadge status={role.status} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
