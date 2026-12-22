import { Authenticated } from '@refinedev/core';

export function RefineGuardBanner() {
  return (
    <Authenticated key="guard-banner" fallback={<p>Please sign in first.</p>}>
      <div>Authenticated workspace access enabled.</div>
    </Authenticated>
  );
}
