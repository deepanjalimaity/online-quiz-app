import { useEffect, useState } from "react";

const R = 70;
const C = 2 * Math.PI * R;

export default function ScoreRing({ percent, label }) {
  const [drawn, setDrawn] = useState(0);

  // Flip to the real value after mount so the CSS transition animates the arc.
  useEffect(() => {
    const t = setTimeout(() => setDrawn(percent), 150);
    return () => clearTimeout(t);
  }, [percent]);

  const color = percent >= 70 ? "var(--mint)" : percent >= 50 ? "var(--lemon)" : "var(--coral)";

  return (
    <div className="score-ring">
      <svg width="180" height="180" viewBox="0 0 180 180">
        <circle cx="90" cy="90" r={R} fill="none" stroke="var(--panel-line)" strokeWidth="14" />
        <circle
          cx="90" cy="90" r={R} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - drawn / 100)}
          transform="rotate(-90 90 90)"
          style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.2, 0.8, 0.2, 1)" }}
        />
      </svg>
      <div className="score-ring-text">{label}</div>
    </div>
  );
}
