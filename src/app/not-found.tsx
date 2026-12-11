import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band">
      <div className="wrap">
        <h1 className="text-3xl font-black">ページが見つかりません</h1>
        <p className="mt-4">
          <Link href="/" className="font-bold text-orange-ink hover:underline">
            トップへ戻る
          </Link>
        </p>
      </div>
    </section>
  );
}
