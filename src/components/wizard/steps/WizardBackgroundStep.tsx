import { BackgroundList } from '../../shared/BackgroundList';

interface Props {
  selected: string;
  onSelect: (name: string) => void;
}

export function WizardBackgroundStep({ selected, onSelect }: Props) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-crt-text-dim uppercase tracking-wider">
        Choose a background <span className="normal-case">(optional)</span>
      </p>
      <BackgroundList selected={selected} onSelect={onSelect} showClear />
    </div>
  );
}
