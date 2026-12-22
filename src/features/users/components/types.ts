export interface UserCardSummary {
  id: string;
  fullName: string;
  email: string;
  department: string;
  isActive: boolean;
}

export interface UserProfileCardProps {
  user: UserCardSummary;
  onEdit?: (userId: string) => void;
  onDeactivate?: (userId: string) => void;
}
