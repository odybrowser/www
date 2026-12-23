import { useCallback, useEffect, useRef, useState } from "react";

export function useIntro(rotate: (degrees: number) => void) {
  const demo = useRef<HTMLDivElement>(null);
  const stopped = useRef(false);

  const [demonstrating, setDemonstrating] = useState(false);
  const stop = useCallback(() => {
    stopped.current = true;
    setDemonstrating(false);
  }, []);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!demo.current || motion.matches || stopped.current) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (stopped.current || motion.matches || !entry.isIntersecting || entry.intersectionRatio < 0.55) return;
        observer.disconnect();
        setDemonstrating(true);
        const start = performance.now();
        function tick(now: number) {
          if (stopped.current || motion.matches) return stop();
          const progress = Math.min(1, (now - start) / 2400);
          rotate(180 * (1 - Math.cos(Math.PI * progress)));
          if (progress < 1) frame = requestAnimationFrame(tick);
          else stop();
        }
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.55 },
    );
    observer.observe(demo.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [rotate, stop]);

  return { demo, stop, demonstrating };
}
