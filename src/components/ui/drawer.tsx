import clsx from 'clsx';
import type { ComponentPropsWithoutRef, HTMLAttributes } from 'react';
import { Drawer as DrawerPrimitive } from 'vaul';

export function Drawer(
  props: ComponentPropsWithoutRef<typeof DrawerPrimitive.Root>,
) {
  return <DrawerPrimitive.Root {...props} />;
}

export const DrawerTrigger = DrawerPrimitive.Trigger;
export const DrawerClose = DrawerPrimitive.Close;

export function DrawerContent({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof DrawerPrimitive.Content>) {
  return (
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Overlay className="drawer-overlay" />
      <DrawerPrimitive.Content
        className={clsx('drawer-content', className)}
        {...props}
      >
        {children}
      </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
  );
}

export function DrawerHeader({
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div {...props}>{children}</div>;
}

export const DrawerTitle = DrawerPrimitive.Title;
export const DrawerDescription = DrawerPrimitive.Description;
