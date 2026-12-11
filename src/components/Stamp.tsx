import type { Status } from "@/content/profile";

const tone: Record<Status, string> = {
  稼働中: "text-orange-ink",
  運用中: "text-orange-ink",
  開発中: "text-steel",
  試作: "text-steel",
  停止中: "text-mute",
  途中: "text-mute",
};

export function Stamp({ status }: { status: Status }) {
  return <span className={`stamp ${tone[status]}`}>{status}</span>;
}
