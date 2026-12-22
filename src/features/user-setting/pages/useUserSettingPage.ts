import { useEffect, useState } from 'react';
import { useBreadcrumbLabel, useProfile } from '@/providers';

export function useUserSettingPage() {
  const { profile, updateFullName } = useProfile();
  const { label, setLabel } = useBreadcrumbLabel();
  const [draftName, setDraftName] = useState(profile.fullName);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLabel('User Settings');
  }, [setLabel]);

  const handleSave = () => {
    if (!draftName.trim()) return;
    updateFullName(draftName.trim());
    setSaved(true);
  };

  return {
    profile,
    breadcrumbLabel: label,
    draftName,
    saved,
    setDraftName,
    handleSave,
  };
}
