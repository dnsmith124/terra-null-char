import { type ReactNode, useEffect } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <div className="relative bg-crt-bg border-2 border-crt-border w-full sm:max-w-md max-h-[85vh] flex flex-col rounded-t-lg sm:rounded-lg">
        <div className="flex items-center justify-between px-4 py-3 border-b border-crt-border">
          <h2 className="text-base uppercase tracking-widest text-crt-amber crt-glow">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-crt-text-dim hover:text-crt-amber text-xl leading-none"
          >
            &times;
          </button>
        </div>
        <div className="p-4 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
