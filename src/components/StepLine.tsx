import type { Step } from "@/content/profile";

// 開発の工程を、一本の線の上の停留所として並べる
export function StepLine({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative grid gap-0 lg:grid-cols-7">
      <span aria-hidden className="absolute left-[15px] top-0 bottom-0 w-1 rounded bg-steel lg:left-0 lg:right-0 lg:top-[15px] lg:bottom-auto lg:h-1 lg:w-auto" />
      {steps.map((s, i) => {
        const hot = s.name === "セキュリティ" || s.name === "運用";
        return (
          <li key={s.name} className="relative grid grid-cols-[48px_minmax(0,1fr)] pb-6 lg:block lg:pb-0 lg:pr-3">
            <span
              aria-hidden
              className={`relative z-10 grid size-[34px] place-items-center rounded-full border-4 font-display text-xs font-[800] ${hot ? "border-orange bg-orange text-[#16181b]" : "border-steel bg-paper text-steel"}`}
            >
              {i + 1}
            </span>
            <div className="lg:mt-3">
              <p className="font-bold">{s.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-mute">{s.what}</p>
              <p className="mt-1.5 text-xs font-bold text-steel">{s.proof}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
