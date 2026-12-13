const R = 22;
const C = 2 * Math.PI * R;

export default function TimerRing({ timeLeft, total }) {
  const urgent = timeLeft <= 5;
  return (
    <div className={"timer" + (urgent ? " urgent" : "")} aria-label={`${timeLeft} seconds left`}>
      <svg width="56" height="56" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r={R} fill="none" stroke="var(--panel-line)" strokeWidth="5" />
        <circle
          cx="28" cy="28" r={R} fill="none" strokeWidth="5" strokeLinecap="round"
          stroke={urgent ? "var(--coral)" : "var(--lemon)"}
          strokeDasharray={C}
          strokeDashoffset={C * (1 - timeLeft / total)}
          transform="rotate(-90 28 28)"
          style={{ transition: "stroke-dashoffset 1s linear, stroke 0.3s" }}
        />
      </svg>
      <span>{timeLeft}</span>
    </div>
  );
}
