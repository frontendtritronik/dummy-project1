import * as DialogPrimitive from '@radix-ui/react-dialog';
import type { ReactNode } from 'react';

export interface StandaloneDialogPartProps {
  children: ReactNode;
}

/**
 * Intentionally exports a standalone Radix compound part (no Dialog.Root).
 * Used to verify Ruckus refuses compound parts with COMPOUND_PART_NEEDS_PARENT.
 */
export function StandaloneDialogPart({ children }: StandaloneDialogPartProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Content>{children}</DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
