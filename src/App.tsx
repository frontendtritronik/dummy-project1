import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  CloudSun,
  KeyRound,
  Moon,
  Settings,
  Sun,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ExpiredLinkPage } from '@/features/auth/pages/expired-link/ExpiredLinkPage';
import { ForgotPasswordPage } from '@/features/auth/pages/forgot-password/ForgotPasswordPage';
import { DeleteRoleDialog } from '@/features/roles/components/DeleteRoleDialog';
import { RoleStatusBadge } from '@/features/roles/components/RoleStatusBadge';
import { UserSettingPage } from '@/features/user-setting/pages/UserSettingPage';
import { UserDetailDrawer } from '@/features/users/components/UserDetailDrawer';
import { UserProfileCard } from '@/features/users/components/UserProfileCard';
import { WeatherDashboardPage } from '@/features/weather/pages/WeatherDashboardPage';
import {
  BreadcrumbProvider,
  ProfileProvider,
  ThemeProvider,
  useTheme,
} from '@/providers';

const queryClient = new QueryClient();

type SectionKey = 'weather' | 'directory' | 'auth' | 'settings';

function WorkspaceShell() {
  const { theme, setTheme } = useTheme();
  const [section, setSection] = useState<SectionKey>('weather');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  return (
    <div className="app-shell" data-theme={theme}>
      <aside className="app-sidebar">
        <div className="brand-lockup">
          <strong>Dummy Workspace</strong>
          <span>CPM + Cakra + Open-Meteo</span>
        </div>

        <nav className="nav-list" aria-label="Workspace sections">
          <button
            type="button"
            className={`nav-btn ${section === 'weather' ? 'nav-btn--active' : ''}`}
            onClick={() => setSection('weather')}
          >
            <CloudSun size={16} aria-hidden="true" />
            Live Weather API
          </button>
          <button
            type="button"
            className={`nav-btn ${section === 'directory' ? 'nav-btn--active' : ''}`}
            onClick={() => setSection('directory')}
          >
            <Users size={16} aria-hidden="true" />
            Users &amp; Roles UI
          </button>
          <button
            type="button"
            className={`nav-btn ${section === 'auth' ? 'nav-btn--active' : ''}`}
            onClick={() => setSection('auth')}
          >
            <KeyRound size={16} aria-hidden="true" />
            Auth Pages
          </button>
          <button
            type="button"
            className={`nav-btn ${section === 'settings' ? 'nav-btn--active' : ''}`}
            onClick={() => setSection('settings')}
          >
            <Settings size={16} aria-hidden="true" />
            Account Settings
          </button>
        </nav>

        <div className="sidebar-footer">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? (
              <>
                <Moon size={14} aria-hidden="true" /> Dark Mode
              </>
            ) : (
              <>
                <Sun size={14} aria-hidden="true" /> Light Mode
              </>
            )}
          </Button>
        </div>
      </aside>

      <main className="app-main">
        {section === 'weather' && <WeatherDashboardPage />}

        {section === 'directory' && (
          <div className="page-stack">
            <section className="page-header">
              <div>
                <span className="eyebrow">Custom UI Components</span>
                <h1>Users &amp; Roles Playground</h1>
                <p className="muted-text">
                  Interactive preview of cards, badges, vaul drawer, and Radix
                  dialogs.
                </p>
              </div>
            </section>

            <div className="two-col-grid">
              <Card>
                <CardHeader>
                  <h2 className="section-title">User Profile Card</h2>
                </CardHeader>
                <CardContent>
                  <UserProfileCard
                    user={{
                      id: 'usr-101',
                      fullName: 'Ada Lovelace',
                      email: 'ada@example.com',
                      department: 'Platform Engineering',
                      isActive: true,
                    }}
                    onEdit={() => setDrawerOpen(true)}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h2 className="section-title">Role Status &amp; Overlays</h2>
                </CardHeader>
                <CardContent>
                  <div className="pill-row">
                    <RoleStatusBadge status="active" showDot />
                    <RoleStatusBadge status="inactive" showDot />
                    <RoleStatusBadge status="archived" />
                  </div>
                  <div className="action-row">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setDrawerOpen(true)}
                    >
                      Open Vaul Drawer
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() => setDeleteDialogOpen(true)}
                    >
                      Open Delete Dialog
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <UserDetailDrawer
              open={drawerOpen}
              userName="Ada Lovelace"
              userEmail="ada@example.com"
              onOpenChange={setDrawerOpen}
            />
            <DeleteRoleDialog
              role={{ id: 'role-1', name: 'Operations Admin' }}
              open={deleteDialogOpen}
              onOpenChange={setDeleteDialogOpen}
            />
          </div>
        )}

        {section === 'auth' && (
          <div className="two-col-grid">
            <ForgotPasswordPage />
            <ExpiredLinkPage />
          </div>
        )}

        {section === 'settings' && (
          <Card>
            <CardContent>
              <UserSettingPage />
            </CardContent>
          </Card>
        )}
      </main>

      <Toaster position="top-right" />
    </div>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ThemeProvider>
          <BreadcrumbProvider>
            <ProfileProvider
              initialProfile={{
                id: 'u-1',
                fullName: 'Ada Lovelace',
                email: 'ada@example.com',
                role: 'Admin',
              }}
            >
              <WorkspaceShell />
            </ProfileProvider>
          </BreadcrumbProvider>
        </ThemeProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
