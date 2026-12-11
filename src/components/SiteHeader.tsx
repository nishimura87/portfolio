import Link from "next/link";
import { profile, visibleBikes } from "@/content/profile";
import { Avatar } from "./Avatar";
import { SocialLinks } from "./SocialIcons";

// バイク歴は、見本以外の行が1つ以上あるときだけメニューに出す
const links = [
  { href: "/#works", label: "作品" },
  { href: "/#skills", label: "技術" },
  { href: "/#garage", label: "バイク屋" },
  ...(visibleBikes().length > 0 ? [{ href: "/bikes/", label: "バイク歴" }] : []),
  { href: "/#about", label: "人柄" },
  { href: "/#contact", label: "連絡先" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-x-6 px-[max(5vw,16px)] xl:px-0">
        <Link href="/" className="font-display flex items-center gap-2.5 py-2.5 text-lg font-[800] tracking-tight">
          <Avatar size={34} />
          {profile.nameEn}
        </Link>
        <nav aria-label="サイト内" className="-mx-3 flex overflow-x-auto">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex min-h-11 flex-none items-center px-3 text-sm font-medium hover:text-orange-ink hover:underline"
            >
              {l.label}
            </Link>
          ))}
          <span aria-hidden className="mx-1 my-3 w-px flex-none bg-line" />
          <SocialLinks itemClassName="grid size-11 flex-none place-items-center hover:text-orange-ink" iconClassName="size-5" />
        </nav>
      </div>
    </header>
  );
}
