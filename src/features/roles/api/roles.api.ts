import type {
  AssignedUser,
  DeleteRoleResult,
  RoleDetail,
  RoleSummary,
} from '../types/domain.type';

export async function fetchRolesList(): Promise<RoleSummary[]> {
  const res = await fetch('/api/roles');
  if (!res.ok) throw new Error('Failed to load roles');
  return (await res.json()) as RoleSummary[];
}

export async function fetchRoleDetail(roleId: string): Promise<RoleDetail> {
  const res = await fetch(`/api/roles/${roleId}`);
  if (!res.ok) throw new Error('Failed to load role detail');
  return (await res.json()) as RoleDetail;
}

export async function fetchRoleAssignedUsers(
  roleId: string,
): Promise<AssignedUser[]> {
  const res = await fetch(`/api/roles/${roleId}/users`);
  if (!res.ok) throw new Error('Failed to load assigned users');
  return (await res.json()) as AssignedUser[];
}

export async function deleteRole(roleId: string): Promise<DeleteRoleResult> {
  const res = await fetch(`/api/roles/${roleId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete role');
  return (await res.json()) as DeleteRoleResult;
}
