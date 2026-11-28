export const scoreColor = (s) => (s >= 75 ? "#0b4d3a" : s >= 50 ? "#b8893b" : "#a4452c");

// Pure SVG ring. Children render in the centre.
export default function ScoreRing({ value, size = 112, stroke = 9, children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#dde3dd" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={scoreColor(value)} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(Math.max(value, 0), 100) / 100)}
          style={{ transition: "stroke-dashoffset 900ms cubic-bezier(.2,.7,.2,1), stroke 900ms" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}
