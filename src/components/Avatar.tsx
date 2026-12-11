import { useId } from "react";

// 似顔絵アイコン。写真をもとに描いたイラスト（写真そのものは使っていない）
export function Avatar({ size = 64, className = "" }: { size?: number; className?: string }) {
  const skin = "#e9b892";
  const skinShade = "#d59f78";
  const hair = "#3b2b23";
  const ink = "#16181b";
  const clip = `avatar-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label="Kenya Nishimura の似顔絵"
      className={`flex-none ${className}`}
    >
      <defs>
        <clipPath id={clip}>
          <circle cx="100" cy="100" r="100" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="200" height="200" fill="#ff5a1f" />
        <g transform="translate(100 104) scale(1.16) translate(-100 -96)">
        {/* 長袖（黒）とTシャツ（白） */}
        <path d="M14 200 Q20 168 46 156 L154 156 Q180 168 186 200 Z" fill={ink} />
        <path d="M30 200 Q36 160 74 148 L126 148 Q164 160 170 200 Z" fill="#fbfaf7" stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M60 170 Q58 186 62 200 M140 170 Q142 186 138 200" fill="none" stroke={ink} strokeOpacity="0.25" strokeWidth="3" />
        {/* 胸ポケット */}
        <rect x="114" y="170" width="24" height="24" rx="2" fill="none" stroke={ink} strokeWidth="3" />
        {/* 首 */}
        <path d="M84 112 L116 112 L118 140 L82 140 Z" fill={skinShade} />
        {/* ネックゲイター（黒） */}
        <path d="M70 146 Q100 166 130 146 L124 128 Q100 142 76 128 Z" fill={ink} />
        {/* 耳 */}
        <ellipse cx="65" cy="88" rx="7" ry="11" fill={skinShade} stroke={ink} strokeWidth="3" />
        <ellipse cx="135" cy="88" rx="7" ry="11" fill={skinShade} stroke={ink} strokeWidth="3" />
        {/* 顔 */}
        <path
          d="M67 72 Q67 42 100 42 Q133 42 133 72 L131 98 Q127 126 100 130 Q73 126 69 98 Z"
          fill={skin}
          stroke={ink}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M126 76 L125 98 Q121 120 104 127 Q122 112 122 92 Z" fill={skinShade} opacity="0.7" />
        {/* 髪 */}
        <path
          d="M62 82 Q56 46 86 34 Q100 26 118 32 Q144 40 139 82 Q134 62 120 56 Q108 52 100 58 Q90 52 78 58 Q66 66 62 82 Z"
          fill={hair}
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M90 38 Q100 26 116 30 M100 36 Q108 28 120 34" fill="none" stroke={hair} strokeWidth="4" strokeLinecap="round" />
        {/* 眉 */}
        <path d="M76 74 Q84 70 94 73 M106 73 Q116 70 124 74" fill="none" stroke={hair} strokeWidth="4" strokeLinecap="round" />
        {/* サングラス */}
        <path d="M66 84 L72 84 M128 84 L134 84" stroke="#cfc6bb" strokeWidth="3" />
        <rect x="71" y="78" width="25" height="17" rx="7" fill="#2a2a2f" stroke="#cfc6bb" strokeWidth="3" />
        <rect x="104" y="78" width="25" height="17" rx="7" fill="#2a2a2f" stroke="#cfc6bb" strokeWidth="3" />
        <path d="M96 84 Q100 81 104 84" fill="none" stroke="#cfc6bb" strokeWidth="3" />
        <path d="M75 82 L81 82 M108 82 L114 82" stroke="#fff" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" />
        {/* 鼻 */}
        <path d="M100 96 L97 106 Q100 108 103 106" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* ひげと口 */}
        <path d="M90 110 Q100 107 110 110" fill="none" stroke={hair} strokeWidth="2.5" strokeOpacity="0.55" strokeLinecap="round" />
        <path d="M93 114 Q100 116 107 114" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        <path d="M95 119 Q100 122 105 119 L103 126 Q100 128 97 126 Z" fill={hair} opacity="0.85" />
        </g>
      </g>
      <circle cx="100" cy="100" r="98" fill="none" stroke={ink} strokeWidth="4" />
    </svg>
  );
}
