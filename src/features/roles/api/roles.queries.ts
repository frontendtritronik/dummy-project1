import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  deleteRole,
  fetchRoleAssignedUsers,
  fetchRoleDetail,
  fetchRolesList,
} from './roles.api';

export const rolesKeys = {
  all: ['roles'] as const,
  list: () => [...rolesKeys.all, 'list'] as const,
  detail: (roleId: string) => [...rolesKeys.all, 'detail', roleId] as const,
  assignedUsers: (roleId: string) =>
    [...rolesKeys.all, 'users', roleId] as const,
};

export function useRolesListQuery() {
  return useQuery({
    queryKey: rolesKeys.list(),
    queryFn: () => fetchRolesList(),
  });
}

export function useRoleDetailQuery(roleId: string | null) {
  return useQuery({
    queryKey: rolesKeys.detail(roleId ?? ''),
    queryFn: () => fetchRoleDetail(roleId!),
    enabled: Boolean(roleId),
  });
}

export function useRoleAssignedUsersQuery(
  roleId: string | null,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: rolesKeys.assignedUsers(roleId ?? ''),
    queryFn: () => fetchRoleAssignedUsers(roleId!),
    enabled: (options?.enabled ?? true) && Boolean(roleId),
  });
}

export function useDeleteRoleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (roleId: string) => deleteRole(roleId),
    onSuccess: async (_data, roleId) => {
      queryClient.removeQueries({ queryKey: rolesKeys.detail(roleId) });
      await queryClient.invalidateQueries({ queryKey: rolesKeys.list() });
    },
  });
}
