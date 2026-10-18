import type { CSSProperties, ReactNode } from "react";

// Deterministic pseudo-random star positions (same on server and client)
const stars = Array.from({ length: 64 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    top: `${(r(2) * 100).toFixed(2)}%`,
    size: 1 + r(3) * 2.2,
    d: `${(2.4 + r(4) * 3.5).toFixed(2)}s`,
    delay: `${(r(5) * 4).toFixed(2)}s`,
  };
});

/** Night-sky backdrop: a warm glow over espresso-to-ink, with twinkling stars. Fills its positioned parent. */
export function StarField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgb(94 83 69 / 0.75), transparent 70%), linear-gradient(to bottom, var(--color-espresso-deep), var(--color-ink))",
        }}
      />
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={
            {
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              "--d": s.d,
              "--delay": s.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function StarsBand({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`relative flex flex-col overflow-hidden bg-ink text-white ${className}`}>
      <StarField />
      <div className="relative flex flex-1 flex-col justify-center">{children}</div>
    </section>
  );
}
