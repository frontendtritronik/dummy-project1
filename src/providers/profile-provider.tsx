import { createContext, useContext, useState, type ReactNode } from 'react';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

interface ProfileContextValue {
  profile: UserProfile;
  updateFullName: (fullName: string) => void;
}

export const ProfileContext = createContext<ProfileContextValue | undefined>(
  undefined,
);

export function ProfileProvider({
  initialProfile,
  children,
}: {
  initialProfile: UserProfile;
  children: ReactNode;
}) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);

  const updateFullName = (fullName: string) => {
    setProfile((prev) => ({ ...prev, fullName }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateFullName }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return ctx;
}
