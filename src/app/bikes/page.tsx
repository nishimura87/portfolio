import type { Metadata } from "next";
import Link from "next/link";
import { InstagramIcon } from "@/components/SocialIcons";
import { bikePeriod, bikesNote, profile, visibleBikes } from "@/content/profile";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "バイク歴",
  description: `${profile.nameEn}がこれまでに乗ってきたバイク。`,
};

function PhotoPlaceholder() {
  return (
    <div className="grid h-full place-items-center bg-soft text-mute">
      <svg viewBox="0 0 120 64" aria-hidden className="w-2/5" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="22" cy="44" r="16" />
        <circle cx="98" cy="44" r="16" />
        <path d="M22 44 L48 40 L60 18 L84 18 L98 44 M44 22 h20" />
      </svg>
    </div>
  );
}

export default function BikesPage() {
  const bikes = visibleBikes();
  const hasSample = bikes.some((b) => b.sample);

  return (
    <>
      <section className="px-[max(5vw,16px)] pt-[clamp(32px,6vw,64px)]">
        <div className="wrap">
          <Link href="/#garage" className="text-sm font-bold text-mute hover:text-orange-ink">
            ← トップへ
          </Link>
          <p className="font-display mt-6 text-sm font-[800] text-orange-ink">Riding history</p>
          <h1 className="mt-1 text-[clamp(32px,5vw,52px)] font-black leading-tight">バイク歴</h1>
          <p className="mt-3 max-w-[40em] text-mute">
            これまでに乗ってきたバイクを、写真とひと言で並べています。
          </p>
          {hasSample ? (
            <p className="mt-5 rounded-md border-2 border-dashed border-orange-ink px-4 py-2 text-sm font-bold text-orange-ink">
              見本を表示しています（開発中だけの表示で、公開するサイトには出ません）
            </p>
          ) : null}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          {bikes.length === 0 ? (
            <p className="text-mute">写真と一緒に、準備しています。</p>
          ) : (
            <ol className="relative">
              <span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-1 rounded bg-line md:left-[calc(8em+7px)]" />
              {bikes.map((b) => (
                <li key={`${b.ageFrom}${b.model}`} className="relative grid gap-4 pb-12 pl-9 md:grid-cols-[8em_minmax(0,1fr)] md:gap-0 md:pl-0">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-2 size-[18px] rounded-full border-4 md:left-[8em] ${b.current ? "border-orange bg-orange" : "border-ink bg-paper"}`}
                  />
                  <p className="font-display pt-0.5 text-lg font-[800] leading-tight md:pr-6">{bikePeriod(b)}</p>
                  <article className="ticket grid overflow-hidden md:ml-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                    <div className="aspect-[4/3] border-b-2 border-ink md:border-b-0 md:border-r-2">
                      {b.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={asset(b.photo)} alt={`${b.maker} ${b.model}`} loading="lazy" className="h-full w-full object-cover" style={b.photoPosition ? { objectPosition: b.photoPosition } : undefined} />
                      ) : (
                        <PhotoPlaceholder />
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-mute">{b.maker}</p>
                          <h2 className="font-display text-2xl font-[800] leading-tight">{b.model}</h2>
                        </div>
                        {b.current ? <span className="stamp text-orange-ink">いま乗っている</span> : null}
                      </div>
                      {b.cc ? (
                        <p className="mt-3 inline-block rounded bg-steel-soft px-2 py-0.5 text-sm font-bold text-steel">
                          <span className="font-display">{b.cc}</span> cc
                        </p>
                      ) : null}
                      {b.memo ? <p className="mt-3 text-[15px]">{b.memo}</p> : null}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          )}
          {bikes.length > 0 ? <p className="mb-8 text-mute">{bikesNote}</p> : null}

          <a
            href={profile.instagram}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-4 font-bold text-paper hover:bg-orange-ink"
          >
            <InstagramIcon className="size-5" />
            最近のバイクの投稿は Instagram で
          </a>
        </div>
      </section>
    </>
  );
}
