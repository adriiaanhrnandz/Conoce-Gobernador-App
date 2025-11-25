import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

// Root
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;

// Overlay
export const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>((props, ref) => {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      className={`fixed inset-0 bg-black/50 backdrop-blur-sm ${props.className}`}
      {...props}
    />
  );
});
DialogOverlay.displayName = "DialogOverlay";

// Content
export const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  return (
    <DialogPrimitive.Portal>
      {/* Pasamos todas las props al Overlay */}
      <DialogOverlay {...props} />
      <DialogPrimitive.Content
        ref={ref}
        className={`fixed left-1/2 top-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg ${className}`}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});
DialogContent.displayName = "DialogContent";

// Header y Title (opcional, puedes usar directamente)
export const DialogHeader = DialogPrimitive.Content;
export const DialogTitle = DialogPrimitive.Title;
