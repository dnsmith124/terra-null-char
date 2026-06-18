import { Modal } from './Modal';
import { BackgroundList } from './BackgroundList';
import { BACKGROUNDS, type BackgroundDef } from '../../data/backgrounds';

interface BackgroundPickerProps {
  open: boolean;
  onClose: () => void;
  onSelect: (bg: BackgroundDef) => void;
  currentBackground: string;
}

export function BackgroundPicker({ open, onClose, onSelect, currentBackground }: BackgroundPickerProps) {
  return (
    <Modal open={open} onClose={onClose} title="Select Background">
      <BackgroundList
        selected={currentBackground}
        onSelect={(name) => {
          const bg = BACKGROUNDS.find((b) => b.name === name);
          if (bg) {
            onSelect(bg);
            onClose();
          }
        }}
      />
    </Modal>
  );
}
