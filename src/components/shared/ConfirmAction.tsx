interface ConfirmActionProps {
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
  className?: string;
}

export function ConfirmAction({ message, onCancel, onConfirm, className = '' }: ConfirmActionProps) {
  return (
    <div className={`flex items-center gap-2 text-xs ${className}`}>
      <span className="text-crt-red">{message}</span>
      <button
        type="button"
        onClick={onCancel}
        className="text-crt-text-dim px-1.5 py-0.5 border border-crt-border"
      >
        CANCEL
      </button>
      <button
        type="button"
        onClick={onConfirm}
        className="text-crt-red px-1.5 py-0.5 border border-crt-red active:bg-crt-red/10"
      >
        CONFIRM
      </button>
    </div>
  );
}
