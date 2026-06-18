interface Props {
  credits: number;
  onCreditsChange: (credits: number) => void;
}

export function WizardKitStep({ credits, onCreditsChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-crt-text-dim uppercase tracking-wider">Starting Kit</p>
      <div className="border border-crt-border p-3">
        <p className="text-sm text-crt-text-dim">
          Equipment kits are coming in a future update. For now, set your starting credits and equip gear after creation.
        </p>
      </div>
      <div>
        <label className="text-xs text-crt-text-dim uppercase block mb-1">Starting Credits</label>
        <div className="flex items-center gap-2">
          <span className="text-crt-amber">¤</span>
          <input
            type="number"
            min={0}
            value={credits}
            onChange={(e) => onCreditsChange(Math.max(0, parseInt(e.target.value) || 0))}
            className="w-32 bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-amber text-right"
          />
        </div>
      </div>
    </div>
  );
}
