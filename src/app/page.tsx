import { Fragment } from "react";
import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { BikeArt } from "@/components/BikeArt";
import { InstagramIcon } from "@/components/SocialIcons";
import { SectionHeading } from "@/components/SectionHeading";
import { StepLine } from "@/components/StepLine";
import { WorkOrderCard } from "@/components/WorkOrderCard";
import { career, dualWork, garage, person, pet, profile, skills, specSheet, strengths, visibleBikes, works } from "@/content/profile";
import { asset } from "@/lib/asset";

export default function Home() {
  const stokora = works.find((w) => w.slug === "stokora");

  return (
    <>
      {/* ヒーロー */}
      <section className="px-[max(5vw,16px)] pt-[clamp(32px,6vw,72px)]">
        <div className="wrap">
          <p className="font-display text-[clamp(44px,9vw,112px)] font-[800] leading-[0.95] tracking-[-0.03em]">
            {profile.nameEn}
          </p>
          <div className="mt-5 grid gap-x-12 gap-y-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-end">
            <h1 className="text-[clamp(22px,2.8vw,32px)] font-black leading-snug">{profile.tagline}</h1>
            <p className="text-[15px] text-mute md:text-base">{profile.intro}</p>
          </div>

          <div className="mt-8 grid items-center gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <BikeArt />
            <div className="ticket p-5">
              <div className="flex items-center gap-4 border-b border-line pb-3">
                <Avatar size={76} />
                <div className="flex-1">
                  <p className="font-display text-xs font-[800] text-mute">SPEC</p>
                  <p className="font-bold">諸元表</p>
                </div>
              </div>
              <dl className="mt-1">
                {specSheet.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[5.5em_minmax(0,1fr)] gap-2 border-b border-dashed border-line py-2 text-[15px] last:border-0">
                    <dt className="text-mute">{k}</dt>
                    <dd className="font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-10 bg-orange px-[max(5vw,16px)] py-4 text-[#16181b]">
        <div className="wrap flex flex-wrap items-baseline gap-x-6 gap-y-1">
          <p className="font-black">いまやっていること</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-bold">
            {profile.now.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* 二つの仕事場 */}
      <section className="band pb-0">
        <div className="wrap">
          <SectionHeading label={dualWork.label} title={dualWork.title} />
          <div className="grid items-stretch gap-5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            {dualWork.sides.map((side, i) => (
              <Fragment key={side.tag}>
                {i === 1 ? (
                  <span aria-hidden className="font-display grid place-items-center text-4xl font-[800] text-orange-ink">
                    ×
                  </span>
                ) : null}
                <div className="rounded-md border-2 border-ink p-5">
                  <p className="font-display text-xs font-[800] text-orange-ink">{side.tag}</p>
                  <h3 className="mt-1 text-2xl font-black">{side.name}</h3>
                  <p className="mt-2 text-mute">{side.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {side.items.map((it) => (
                      <li key={it} className="rounded-full border border-line px-3 py-1 text-sm font-bold">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Fragment>
            ))}
          </div>
          <p className="mt-6 text-lg font-black">{dualWork.bridge}</p>
        </div>
      </section>

      {/* 強み */}
      <section className="band">
        <div className="wrap">
          <SectionHeading label="Strengths" title="作るところから、使われ続けるところまで" />
          <div className="grid gap-x-10 border-t-2 border-ink md:grid-cols-2">
            {strengths.map((s) => (
              <div key={s.title} className="border-b border-line py-6">
                <h3 className="text-xl font-black">{s.title}</h3>
                <p className="mt-2 text-mute">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 作品 */}
      <section className="band bg-soft">
        <div className="wrap">
          <SectionHeading
            id="works"
            label="Works"
            title="作業記録"
            lead="どれも「症状」から始まっています。解きたかった課題、作ったもの、使った技術を、整備の作業票の形でまとめました。"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {works.map((w, i) => (
              <WorkOrderCard key={w.slug} work={w} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 技術 */}
      <section className="band">
        <div className="wrap">
          <SectionHeading
            id="skills"
            label="Engineering"
            title="一人で、要件から運用まで"
            lead="販売管理システム stokora での工程です。見た目より、どう作って、どう守って、どう回しているかを大事にしています。"
          />
          {stokora?.steps ? <StepLine steps={stokora.steps} /> : null}
          <p className="mt-6">
            <Link href="/works/stokora/" className="font-bold text-orange-ink hover:underline">
              stokora の作業記録を見る →
            </Link>
          </p>

          <h3 className="mt-16 text-xl font-black">技術と、使った場所</h3>
          <p className="mt-1 text-mute">点数ではなく、どこで使ったかで書いています。</p>
          <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {skills.map((g) => (
              <div key={g.area}>
                <p className="border-b-2 border-ink pb-1 font-black">{g.area}</p>
                <dl>
                  {g.items.map((it) => (
                    <div key={it.name} className="grid gap-x-4 border-b border-line py-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                      <dt className="font-bold">{it.name}</dt>
                      <dd className="text-[15px] text-mute">{it.where}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* バイク屋 */}
      <section className="band bg-[#1f3c58] text-white">
        <div className="wrap grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <div>
            <p id="garage" className="font-display text-sm font-[800] text-orange">
              Garage
            </p>
            <h2 className="mt-1 text-[clamp(26px,3.4vw,38px)] font-black leading-tight">{garage.title}</h2>
            {garage.body.map((p) => (
              <p key={p} className="mt-4 max-w-[38em] opacity-90">
                {p}
              </p>
            ))}
            <div className="mt-6 flex flex-wrap gap-3">
            {visibleBikes().length > 0 ? (
              <Link
                href="/bikes/"
                className="inline-flex min-h-11 items-center rounded-md bg-orange px-4 font-bold text-[#16181b] hover:brightness-110"
              >
                バイク歴を見る →
              </Link>
            ) : null}
            <a
              href={profile.instagram}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-white/80 px-4 font-bold hover:bg-white hover:text-[#1f3c58]"
            >
              <InstagramIcon className="size-5" />
              バイクの投稿を見る
            </a>
            </div>
          </div>
          <div className="rounded-md border-2 border-white/80 p-5">
            <div className="flex items-center justify-between border-b border-white/40 pb-2">
              <p className="font-bold">作業メニュー</p>
              <span className="stamp text-orange">現場</span>
            </div>
            <ul>
              {garage.jobs.map((j) => (
                <li key={j} className="flex items-center gap-3 border-b border-dashed border-white/30 py-3 font-bold last:border-0">
                  <span aria-hidden className="size-3 flex-none rounded-full bg-orange" />
                  {j}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 人柄と経歴 */}
      <section className="band">
        <div className="wrap">
          <SectionHeading id="about" label="About" title="どんな人か" />
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="grid gap-5 sm:grid-cols-2">
              {person.map((p) => (
                <div key={p.title} className="rounded-md border border-line p-5">
                  <h3 className="text-lg font-black">{p.title}</h3>
                  <p className="mt-2 text-[15px] text-mute">{p.body}</p>
                </div>
              ))}
            </div>
            <figure className="ticket relative mx-auto w-full max-w-[360px] self-start bg-paper p-3 lg:max-w-none">
              <span className="stamp absolute -right-2 -top-3 bg-paper text-orange-ink">家族</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(pet.photo)} alt={pet.alt} loading="lazy" className="aspect-[3/4] w-full rounded object-cover" />
              <figcaption className="mt-3 px-1 text-[15px] font-bold leading-relaxed">{pet.caption}</figcaption>
            </figure>
          </div>

          <h3 className="mt-16 text-xl font-black">経歴</h3>
          <p className="mt-1 text-mute">扱う相手が、設備からソフトウェア、そしてバイクへと変わっただけで、ずっと現場で動くものを作っています。</p>
          <ol className="mt-6 grid gap-0 md:grid-cols-6">
            {career.map((c, i) => (
              <li key={c.title} className="relative border-l-4 border-line py-3 pl-5 md:border-l-0 md:border-t-4 md:py-0 md:pl-0 md:pr-4 md:pt-4">
                <span
                  aria-hidden
                  className={`absolute -left-[10px] top-4 size-4 rounded-full border-4 md:-top-[10px] md:left-0 ${i === career.length - 1 ? "border-orange bg-orange" : "border-ink bg-paper"}`}
                />
                <p className="font-bold">{c.title}</p>
                <p className="mt-1 text-sm text-mute">{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
