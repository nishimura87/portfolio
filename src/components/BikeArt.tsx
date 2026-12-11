// ヒーローの絵。横から見たバイクを、作業票の線画のように描く
function Wheel({ cx }: { cx: number }) {
  const spokes = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  return (
    <g>
      <circle cx={cx} cy={250} r={68} fill="none" stroke="var(--ink)" strokeWidth={16} />
      <circle cx={cx} cy={250} r={56} fill="none" stroke="var(--ink)" strokeWidth={3} />
      {spokes.map((a) => (
        <line
          key={a}
          x1={cx + Math.cos(a) * 10}
          y1={250 + Math.sin(a) * 10}
          x2={cx + Math.cos(a + 0.35) * 55}
          y2={250 + Math.sin(a + 0.35) * 55}
          stroke="var(--mute)"
          strokeWidth={1.5}
        />
      ))}
      <circle cx={cx} cy={250} r={12} fill="var(--paper)" stroke="var(--ink)" strokeWidth={4} />
    </g>
  );
}

export function BikeArt() {
  return (
    <svg viewBox="0 0 640 340" role="img" aria-label="横から見たバイクの線画" className="h-auto w-full">
      {/* 地面の影 */}
      <ellipse cx={320} cy={322} rx={270} ry={10} fill="var(--line)" />
      <Wheel cx={130} />
      <Wheel cx={500} />
      {/* スイングアームとフレーム */}
      <path d="M130 250 L270 232" stroke="var(--ink)" strokeWidth={10} strokeLinecap="round" />
      <path d="M232 142 L300 232 L398 140" fill="none" stroke="var(--ink)" strokeWidth={9} strokeLinejoin="round" />
      {/* エンジン */}
      <rect x={262} y={170} width={104} height={72} rx={10} fill="var(--soft)" stroke="var(--ink)" strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={276} x2={352} y1={184 + i * 11} y2={184 + i * 11} stroke="var(--ink)" strokeWidth={2} />
      ))}
      <circle cx={300} cy={236} r={16} fill="var(--paper)" stroke="var(--ink)" strokeWidth={4} />
      {/* マフラー */}
      <path d="M352 236 Q330 276 250 280 L150 282" fill="none" stroke="var(--mute)" strokeWidth={10} strokeLinecap="round" />
      <path d="M150 282 L118 282" stroke="var(--ink)" strokeWidth={14} strokeLinecap="round" />
      {/* シート */}
      <path d="M150 140 Q190 122 268 130 L262 146 Q200 146 160 156 Z" fill="var(--ink)" />
      {/* テールカウル */}
      <path d="M150 140 L104 132 L112 150 L160 156 Z" fill="var(--ink)" />
      {/* タンク（オレンジ） */}
      <path d="M262 128 Q300 92 368 100 Q404 106 410 130 Q402 150 366 152 L268 148 Z" fill="var(--orange)" stroke="var(--ink)" strokeWidth={4} strokeLinejoin="round" />
      <path d="M284 122 Q320 104 370 110" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />
      {/* フロントフォーク */}
      <path d="M414 104 L500 250" stroke="var(--ink)" strokeWidth={11} strokeLinecap="round" />
      <path d="M418 110 L486 226" stroke="var(--mute)" strokeWidth={3} />
      {/* ハンドル */}
      <path d="M404 92 L432 74 L456 80" fill="none" stroke="var(--ink)" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      {/* ヘッドライト */}
      <circle cx={448} cy={124} r={20} fill="var(--paper)" stroke="var(--ink)" strokeWidth={5} />
      <circle cx={452} cy={124} r={8} fill="var(--orange)" />
      {/* フロントフェンダー */}
      <path d="M452 196 Q500 168 548 200" fill="none" stroke="var(--ink)" strokeWidth={6} strokeLinecap="round" />
      {/* 寸法線（作業票らしさ） */}
      <g stroke="var(--steel)" strokeWidth={1.5} fill="var(--steel)">
        <line x1={130} x2={500} y1={30} y2={30} />
        <line x1={130} x2={130} y1={22} y2={38} />
        <line x1={500} x2={500} y1={22} y2={38} />
      </g>
      <text x={315} y={22} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--steel)" fontFamily="var(--font-archivo)">
        Next.js × Laravel × Swift
      </text>
    </svg>
  );
}
