import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useUserSettingPage } from './useUserSettingPage';

export function UserSettingPage() {
  const {
    profile,
    breadcrumbLabel,
    draftName,
    saved,
    setDraftName,
    handleSave,
  } = useUserSettingPage();

  return (
    <main>
      <nav aria-label="Breadcrumb">
        <span>{breadcrumbLabel}</span>
      </nav>

      <h1>Account Settings</h1>
      <p>{profile.email}</p>

      <label htmlFor="full-name-input">Full Name</label>
      <Input
        id="full-name-input"
        value={draftName}
        onChange={(e) => setDraftName(e.target.value)}
      />

      <Button type="button" onClick={handleSave}>
        Save Profile
      </Button>

      {saved && <p>Profile updated.</p>}
    </main>
  );
}
