import { profile } from "@/content/profile";
import { SocialLinks } from "./SocialIcons";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="band wrap !pb-10">
        <p id="contact" className="font-display text-sm font-[800] text-orange">
          Contact
        </p>
        <h2 className="mt-1 text-[clamp(26px,3.4vw,38px)] font-black leading-tight">
          お仕事のご相談、お気軽にどうぞ
        </h2>
        <p className="mt-3 max-w-[40em] opacity-80">
          Webアプリやサイトの制作、既存システムの改修、現場の業務の仕組み化など。まずはメールでご連絡ください。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-12 items-center rounded-md bg-orange px-5 font-bold text-[#16181b] hover:brightness-110"
          >
            {profile.email}
          </a>
          <SocialLinks
            itemClassName="inline-grid size-12 place-items-center rounded-md border border-paper/40 hover:border-paper hover:bg-paper hover:text-ink"
            iconClassName="size-6"
          />
        </div>
        <div className="ruler mt-14 opacity-30" style={{ background: "repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 10px)" }} />
        <p className="mt-4 text-sm opacity-60">© {profile.nameEn}</p>
      </div>
    </footer>
  );
}
