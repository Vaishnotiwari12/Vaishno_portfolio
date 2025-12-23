export function Logo() {
  return (
    <div className="flex items-center gap-3 group" aria-label="Vaishno Tiwari portfolio logo">
      <div className="relative">
        <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center glow-soft group-hover:glow-primary transition-shadow duration-300">
          <span className="font-display font-bold text-lg text-primary-foreground">&lt;/&gt;</span>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="font-display font-bold text-xl text-gradient">VT.</span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground -mt-1">Portfolio</span>
      </div>
    </div>
  );
}

