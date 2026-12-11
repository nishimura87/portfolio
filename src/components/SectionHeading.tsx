export function SectionHeading({ id, label, title, lead }: { id?: string; label: string; title: string; lead?: string }) {
  return (
    <div className="mb-8 md:mb-10">
      <p id={id} className="font-display text-sm font-[800] text-orange-ink">
        {label}
      </p>
      <h2 className="mt-1 text-[clamp(26px,3.4vw,38px)] font-black leading-tight">{title}</h2>
      {lead ? <p className="mt-3 max-w-[42em] text-mute">{lead}</p> : null}
    </div>
  );
}
