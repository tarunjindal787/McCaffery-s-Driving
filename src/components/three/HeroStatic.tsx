export default function HeroStatic() {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 65% 38%, rgba(198,255,61,0.16), transparent 55%)",
        }}
      />
      <svg
        viewBox="0 0 400 420"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* receding road */}
        <polygon points="120,420 280,420 230,160 170,160" fill="#141a26" />
        <polygon points="170,160 230,160 222,120 178,120" fill="#1a2133" />
        {[0, 1, 2, 3, 4].map((i) => {
          const t = i / 5;
          const y = 420 - t * 260;
          const w = 14 - t * 10;
          const x = 200 - w / 2;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={Math.max(6, 22 - t * 14)}
              rx={2}
              fill="#c6ff3d"
              opacity={0.9 - t * 0.3}
            />
          );
        })}

        {/* car, simplified three-quarter silhouette */}
        <g transform="translate(118 248)">
          <ellipse cx="60" cy="108" rx="78" ry="10" fill="#000000" opacity="0.35" />
          <path
            d="M4 90 L10 58 Q18 40 40 36 L118 30 Q140 30 150 48 L160 72 L160 92 Q160 100 150 100 L14 100 Q4 100 4 90 Z"
            fill="#3a4458"
          />
          <path
            d="M44 58 L54 38 Q60 32 72 31 L108 30 Q118 30 124 40 L132 58 Z"
            fill="#1c2432"
          />
          <rect x="138" y="60" width="10" height="10" rx="2" fill="#fafaf8" />
          <rect x="12" y="66" width="56" height="5" rx="2" fill="#c6ff3d" />
          <rect x="92" y="60" width="56" height="5" rx="2" fill="#c6ff3d" />
          <circle cx="36" cy="100" r="16" fill="#060708" />
          <circle cx="128" cy="100" r="16" fill="#060708" />
        </g>
      </svg>
    </div>
  );
}
