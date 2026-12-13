// Decorative animated background: drifting blobs + rising shapes.
const shapes = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: (i * 73) % 100,
  size: 10 + ((i * 7) % 22),
  delay: (i * 1.3) % 9,
  duration: 12 + ((i * 5) % 10),
  type: ["circle", "square", "ring"][i % 3],
}));

export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <span className="blob blob-a" />
      <span className="blob blob-b" />
      <span className="blob blob-c" />
      {shapes.map((s) => (
        <span
          key={s.id}
          className={`shape shape-${s.type}`}
          style={{
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
