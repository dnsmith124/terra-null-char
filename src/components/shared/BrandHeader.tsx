interface BrandHeaderProps {
  variant?: 'hero' | 'compact';
}

export function BrandHeader({ variant = 'hero' }: BrandHeaderProps) {
  if (variant === 'compact') {
    return (
      <span className="text-xs uppercase tracking-[0.3em] text-crt-amber-dim hidden sm:inline">
        Terra Null //
      </span>
    );
  }

  return (
    <>
      <h1 className="text-4xl uppercase tracking-[0.4em] text-crt-amber crt-glow font-bold">
        Terra Null
      </h1>
      <p className="text-xs uppercase tracking-[0.2em] text-crt-text-dim mt-1">
        Character Terminal
      </p>
    </>
  );
}
