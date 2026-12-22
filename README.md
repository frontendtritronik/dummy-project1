# ruckus-testgen-dummy

A clean, standalone React 19 + TypeScript + Vite + Vitest dummy project with custom UI styling and live Open-Meteo Weather API integration, modeled after architectural patterns from:
- `frontendtritronik/dummy-cpm` (TanStack Query, TanStack Router, Zustand, Radix dialogs, feature-sliced API/query hooks)
- `frontendtritronik/dummy-cakra` (view-model page hooks, shadcn/ui `react-hook-form` + Zod forms, `authProvider` object-method network boundary, barrel React Context providers, `vaul` drawers, `react-router-dom`, `react-i18next`, Refine)

## Setup & Run

```bash
npm install
npm run dev        # Interactive custom UI + live Open-Meteo weather search/forecast
npm run type-check
npm run build
```

## Component Coverage Matrix

| Component | Source / Integration | What It Exercises |
| :--- | :--- | :--- |
| `src/features/weather/components/WeatherMetricBadge.tsx` | Custom UI (Weather) | Local props interface & tone variants (`basic`) |
| `src/features/weather/components/CityForecastCard.tsx` | **Open-Meteo Open API** | Live `fetchCityForecast` TanStack `useQuery`, loading/error/retry/success, Zustand °C/°F unit toggle (`advanced unit` & `integration`) |
| `src/features/weather/pages/WeatherDashboardPage.tsx` | **Open-Meteo + JSONPlaceholder** | City geocoding `useQuery`, child forecast card, `react-hook-form` + `zod` alert subscription `useMutation`, Zustand store (`advanced integration`) |
| `src/features/roles/components/RoleStatusBadge.tsx` | `dummy-cpm` | Local props interface, conditional labels (`basic`) |
| `src/components/common/AccessDeniedState.tsx` | `dummy-cpm` | Default props, optional button callback (`basic`) |
| `src/features/users/components/UserProfileCard.tsx` | `dummy-cpm` | Relative `./types` import, local `useState` toggle, callbacks (`intermediate`) |
| `src/features/auth/pages/expired-link/ExpiredLinkPage.tsx` | `dummy-cakra` | View-model page hook (`useExpiredLink`), loading disabled label, child component (`intermediate` / `advanced unit`) |
| `src/features/roles/pages/RolesListPage.tsx` | `dummy-cpm` | TanStack `useQuery` (loading/error/empty/success/retry) + `@tanstack/react-router` `useNavigate` (`advanced unit` & `integration`) |
| `src/features/roles/components/RoleDetailPanel.tsx` | `dummy-cpm` | Dependent `useQuery` (`enabled: Boolean(detailQuery.data)`) + Zustand `useSessionStore` (`advanced unit` & `integration`) |
| `src/features/roles/components/DeleteRoleDialog.tsx` | `dummy-cpm` | Radix `Dialog` overlay, `useMutation` + `mutateAsync`, `react-i18next`, `sonner` toast (`advanced unit` & `integration`) |
| `src/features/auth/pages/forgot-password/ForgotPasswordPage.tsx` | `dummy-cakra` | `react-hook-form` + `zod` + shadcn `<Form>`/`<FormField>`, `authProvider.forgotPassword` object-method boundary, `react-router-dom` `<Link>`, `useTranslation` (`advanced integration`) |
| `src/features/user-setting/pages/UserSettingPage.tsx` | `dummy-cakra` | Throwing React Context hooks (`useProfile`, `useBreadcrumbLabel`) re-exported from `@/providers` barrel (`advanced integration`) |
| `src/features/users/components/UserDetailDrawer.tsx` | `dummy-cakra` / `dummy-cpm` | `vaul` Drawer + `ResizeObserver` jsdom stubbing (`advanced`) |
| `src/components/ui/StandaloneDialogPart.tsx` | `dummy-cakra` | Standalone Radix compound part refusal case (`COMPOUND_PART_NEEDS_PARENT`) |
| `src/features/auth/components/RefineGuardBanner.tsx` | `dummy-cakra` | `@refinedev/core` `<Authenticated>` provider refusal case (`PROVIDER_NOT_DECLARED`) |
