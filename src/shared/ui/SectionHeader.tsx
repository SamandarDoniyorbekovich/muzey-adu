interface Props { number: string; title: string; light?: boolean }

export const SectionHeader = ({ number, title, light }: Props) => (
  <div className={`flex items-center gap-4 mb-12 fade-up ${light ? 'text-paper/40' : 'text-ink/30'}`}>
    <span className="font-mono text-sm tracking-widest">{number}</span>
    <div className={`h-px flex-1 ${light ? 'bg-paper/10' : 'bg-ink/10'}`}></div>
    <h2 className={`font-display text-3xl italic ${light ? 'text-paper' : 'text-ink'}`}>{title}</h2>
  </div>
);