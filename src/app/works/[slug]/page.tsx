import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { Stamp } from "@/components/Stamp";
import { StepLine } from "@/components/StepLine";
import { works } from "@/content/profile";
import { asset } from "@/lib/asset";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  return work ? { title: `${work.name}（${work.kind}）`, description: work.summary } : {};
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const i = works.findIndex((w) => w.slug === slug);
  if (i < 0) notFound();
  const work = works[i];
  const next = works[(i + 1) % works.length];

  return (
    <article>
      <header className="px-[max(5vw,16px)] pt-[clamp(32px,6vw,64px)]">
        <div className="wrap">
          <Link href="/#works" className="text-sm font-bold text-mute hover:text-orange-ink">
            ← 作業記録の一覧
          </Link>
          <div className="ticket mt-5 p-5 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="font-display text-sm font-[800] text-mute">
                  No.{String(i + 1).padStart(3, "0")} · {work.kind}
                </p>
                <h1 className="font-display mt-1 text-[clamp(36px,6vw,64px)] font-[800] leading-none tracking-[-0.02em]">{work.name}</h1>
              </div>
              <Stamp status={work.status} />
            </div>
            <dl className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              <div>
                <dt className="text-xs font-bold text-mute">症状</dt>
                <dd className="mt-1 text-xl font-black leading-snug">{work.symptom}</dd>
                <dt className="mt-5 text-xs font-bold text-mute">担当</dt>
                <dd className="mt-1 font-bold">{work.role}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-mute">作業内容</dt>
                <dd className="mt-1">{work.summary}</dd>
                {work.link ? (
                  <dd className="mt-4">
                    <a href={work.link.href} className="inline-flex min-h-11 items-center rounded-md bg-ink px-4 font-bold text-paper hover:bg-orange-ink">
                      {work.link.label} ↗
                    </a>
                  </dd>
                ) : null}
              </div>
            </dl>
          </div>
        </div>
      </header>

      {work.image ? (
        <div className="px-[max(5vw,16px)] pt-8">
          <div className="wrap overflow-hidden rounded-md border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(work.image)} alt={`${work.name}の画面`} className="w-full" />
          </div>
        </div>
      ) : null}

      <section className="band">
        <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <h2 className="text-2xl font-black">できること</h2>
            <ul className="mt-4 border-t-2 border-ink">
              {work.features.map((f) => (
                <li key={f} className="flex gap-3 border-b border-line py-3">
                  <span aria-hidden className="mt-2.5 size-2.5 flex-none rounded-full bg-orange" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-black">使った部品</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {work.stack.map((s) => (
                <li key={s} className="rounded bg-steel-soft px-3 py-1 text-sm font-bold text-steel">
                  {s}
                </li>
              ))}
            </ul>
            {work.notes?.length ? (
              <div className="mt-8 rounded-md bg-soft p-5">
                <p className="font-bold">メモ</p>
                {work.notes.map((n) => (
                  <p key={n} className="mt-2 text-[15px] text-mute">
                    {n}
                  </p>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {work.steps ? (
        <section className="band bg-soft">
          <div className="wrap">
            <SectionHeading label="Process" title="工程" lead="要件の整理から本番の運用まで、すべて一人で担当しています。" />
            <StepLine steps={work.steps} />
          </div>
        </section>
      ) : null}

      <nav className="band !pt-0" aria-label="次の作品">
        <div className="wrap mt-12 border-t border-line pt-6">
          <Link href={`/works/${next.slug}/`} className="group inline-block">
            <span className="text-sm text-mute">次の作業記録</span>
            <span className="font-display block text-2xl font-[800] group-hover:text-orange-ink">{next.name} →</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
