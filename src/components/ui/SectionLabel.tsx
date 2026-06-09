import { cn } from "../../lib/utils";

type Props = {
  index: string;
  title: string;
  className?: string;
};

export function SectionLabel({ index, title, className }: Props) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.32em] text-bone/55",
        className
      )}
    >
      <span className="text-gold">{index}</span>
      <span className="h-px w-10 bg-bone/25" />
      <span>{title}</span>
    </div>
  );
}
