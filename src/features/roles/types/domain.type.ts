export type RoleStatus = 'active' | 'inactive' | 'archived';

export interface RoleSummary {
  id: string;
  name: string;
  description: string;
  status: RoleStatus;
  assignedUsersCount: number;
}

export interface RoleDetail extends RoleSummary {
  permissions: string[];
  updatedAt: string;
}

export interface AssignedUser {
  id: string;
  name: string;
  email: string;
}

export interface DeleteRoleResult {
  deletedId: string;
  success: boolean;
}
