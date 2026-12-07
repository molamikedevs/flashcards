import { useEffect, useRef, type ReactNode } from 'react';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
};

export function Modal({ isOpen, onClose, label, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Sync React state with the dialog's own open/close API
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onClose={onClose} // fires on Esc
      onClick={(event) => {
        // A click on the backdrop lands on the dialog itself
        if (event.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md bg-transparent p-0 backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
    >
      {/* Render only when open, so the form starts empty every time */}
      {isOpen && children}
    </dialog>
  );
}
