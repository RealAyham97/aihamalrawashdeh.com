import { Plus } from "lucide-react";

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-b-2 border-text">
      {items.map((item) => (
        <details key={item.q} className="group border-t-2 border-text">
          <summary className="row-hover flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h2 className="t-display-s">{item.q}</h2>
            <Plus
              aria-hidden
              className="shrink-0 transition-transform group-open:rotate-45"
              size={26}
            />
          </summary>
          <p className="t-body-l max-w-3xl pb-7">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
