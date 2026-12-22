import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';

export interface UserDetailDrawerProps {
  open: boolean;
  userName: string;
  userEmail: string;
  onOpenChange: (open: boolean) => void;
}

export function UserDetailDrawer({
  open,
  userName,
  userEmail,
  onOpenChange,
}: UserDetailDrawerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 600;
      setCompact(width < 360);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <div ref={containerRef} data-compact={compact}>
          <DrawerHeader>
            <DrawerTitle>{userName}</DrawerTitle>
            <DrawerDescription>{userEmail}</DrawerDescription>
          </DrawerHeader>
          <Button type="button" onClick={() => onOpenChange(false)}>
            Close Drawer
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
