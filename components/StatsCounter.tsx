"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

const defaultStats: Stat[] = [
  { value: 5000, suffix: "+", label: "Projects Completed" },
  { value: 4800, suffix: "+", label: "Happy Customers" },
  { value: 12, suffix: "+", label: "Years Experience" },
  { value: 90, suffix: "+", label: "Service Locations" },
];

export function StatsCounter({ stats = defaultStats }: { stats?: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="text-center">
          <div className="font-heading text-4xl font-extrabold text-gold sm:text-5xl">
            <Counter target={s.value} started={started} />
            {s.suffix}
          </div>
          <p className="mt-1 text-sm font-medium text-ivory/70">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

function Counter({ target, started }: { target: number; started: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!started) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.floor(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target]);
  return <>{n.toLocaleString("en-IN")}</>;
}
