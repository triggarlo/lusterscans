export default function Cover({ series, className = "", badge = true }) {
  const c = series.cover;
  const gradId = `g-${series.id}`;
  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      <svg viewBox="0 0 300 420" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c.from} />
            <stop offset="55%" stopColor={c.via} />
            <stop offset="100%" stopColor={c.to} />
          </linearGradient>
        </defs>
        <rect width="300" height="420" fill={`url(#${gradId})`} />
        {c.motif === "royal" && (
          <>
            <circle cx="150" cy="150" r="55" fill="rgba(255,255,255,0.08)" />
            <path d="M60 420 Q150 260 240 420 Z" fill="rgba(0,0,0,0.25)" />
            <path d="M110 100 L150 40 L190 100 Z" fill="rgba(255,255,255,0.15)" />
          </>
        )}
        {c.motif === "figure" && (
          <>
            <path d="M150 90 L190 420 L110 420 Z" fill="rgba(0,0,0,0.55)" />
            <circle cx="150" cy="70" r="16" fill="rgba(255,255,255,0.6)" />
            <rect x="0" y="330" width="300" height="90" fill="rgba(0,0,0,0.35)" />
          </>
        )}
        {c.motif === "circuit" && (
          <>
            <rect x="90" y="60" width="120" height="300" rx="18" fill="rgba(0,0,0,0.35)" />
            {[100, 150, 200, 250, 300].map((y) => (
              <line key={y} x1="70" y1={y} x2="230" y2={y} stroke="rgba(255,0,255,0.35)" strokeWidth="2" />
            ))}
            <circle cx="150" cy="180" r="24" fill="rgba(217,70,239,0.55)" />
          </>
        )}
        {c.motif === "horizon" && (
          <>
            <circle cx="150" cy="150" r="70" fill="rgba(255,255,255,0.25)" />
            <rect x="0" y="260" width="300" height="160" fill="rgba(30,20,50,0.35)" />
            <rect x="120" y="230" width="18" height="190" fill="rgba(20,10,30,0.6)" />
            <rect x="160" y="200" width="18" height="220" fill="rgba(20,10,30,0.5)" />
          </>
        )}
        {c.motif === "coil" && (
          <>
            <path
              d="M80 340 C60 260 120 260 130 200 C140 140 90 130 100 80"
              stroke="rgba(0,0,0,0.5)"
              strokeWidth="28"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="100" cy="80" r="18" fill="rgba(0,0,0,0.6)" />
          </>
        )}
        {c.motif === "peak" && (
          <>
            <path d="M0 300 L90 190 L150 260 L210 150 L300 300 Z" fill="rgba(0,0,0,0.35)" />
            <path d="M0 340 L110 250 L180 310 L300 230 L300 420 L0 420 Z" fill="rgba(0,0,0,0.25)" />
            <circle cx="150" cy="90" r="14" fill="rgba(255,255,255,0.7)" />
          </>
        )}
        {c.motif === "blade" && (
          <>
            <rect x="140" y="60" width="20" height="260" rx="4" fill="rgba(255,255,255,0.5)" />
            <rect x="110" y="320" width="80" height="20" rx="4" fill="rgba(0,0,0,0.5)" />
            <rect x="0" y="0" width="300" height="420" fill="rgba(0,0,0,0.15)" />
          </>
        )}
        {c.motif === "window" && (
          <>
            <rect x="60" y="40" width="180" height="200" rx="6" fill="rgba(0,0,0,0.3)" />
            <rect x="80" y="60" width="60" height="70" fill="rgba(236,72,153,0.35)" />
            <rect x="160" y="60" width="60" height="70" fill="rgba(236,72,153,0.25)" />
            <rect x="0" y="260" width="300" height="160" fill="rgba(10,5,20,0.45)" />
          </>
        )}
      </svg>
      {badge && series.badge && (
        <span className="absolute top-2 right-2 bg-white/90 text-[10px] tracking-wide font-semibold px-1.5 py-0.5 rounded text-neutral-800">
          {series.badge}
        </span>
      )}
    </div>
  );
}
