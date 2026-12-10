import { Plus } from "lucide-react";

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((it) => (
        <details key={it.q} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-[family-name:var(--font-display)] text-xl [&::-webkit-details-marker]:hidden">
            <span>{it.q}</span>
            <Plus className="size-5 flex-none transition-transform duration-300 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)] group-open:rotate-45 motion-reduce:transition-none" aria-hidden />
          </summary>
          <p className="max-w-prose pb-5 pr-9 text-ink-soft">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
