import Link from "next/link";
import type { Work } from "@/content/profile";
import { Stamp } from "./Stamp";

// 作品カード。整備の作業票（症状 → 作業内容 → 使った部品）の形
export function WorkOrderCard({ work, index }: { work: Work; index: number }) {
  return (
    <Link
      href={`/works/${work.slug}/`}
      className="ticket group flex flex-col bg-paper p-5 transition-transform hover:-translate-y-0.5 md:p-6"
    >
      <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
        <div>
          <p className="font-display text-xs font-[800] text-mute">No.{String(index + 1).padStart(3, "0")} · {work.kind}</p>
          <h3 className="font-display mt-1 text-2xl font-[800] leading-tight group-hover:text-orange-ink">{work.name}</h3>
        </div>
        <Stamp status={work.status} />
      </div>
      <dl className="mt-4 grid gap-3 text-[15px]">
        <div>
          <dt className="text-xs font-bold text-mute">症状</dt>
          <dd className="mt-0.5 font-bold">{work.symptom}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold text-mute">作業内容</dt>
          <dd className="mt-0.5 line-clamp-3">{work.summary}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold text-mute">使った部品</dt>
          <dd className="mt-1 flex flex-wrap gap-1.5">
            {work.stack.slice(0, 5).map((s) => (
              <span key={s} className="rounded bg-steel-soft px-2 py-0.5 text-xs font-bold text-steel">
                {s}
              </span>
            ))}
          </dd>
        </div>
      </dl>
      <p className="mt-auto pt-5 text-sm font-bold text-orange-ink">作業記録を見る →</p>
    </Link>
  );
}
