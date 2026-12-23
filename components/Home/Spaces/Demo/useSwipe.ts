import { type PointerEvent, useEffect, useRef } from "react";

export function useSwipe(switchBy: (direction: number) => void) {
  const stack = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    const node = stack.current;
    if (!node) return;
    let distance = 0;
    let last = 0;
    let switched = false;
    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || Math.abs(event.deltaY) >= Math.abs(event.deltaX)) return;
      event.preventDefault();
      // Momentum events belong to the same swipe.
      if (event.timeStamp - last > 180) {
        switched = false;
        distance = 0;
      }
      last = event.timeStamp;
      distance += event.deltaX;
      if (!switched && Math.abs(distance) > 30) {
        switched = true;
        switchBy(Math.sign(distance));
      }
    }
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [switchBy]);

  return {
    ref: stack,
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      if (!event.isPrimary || event.button !== 0) return;
      start.current = { x: event.clientX, y: event.clientY };
      swiped.current = false;
      const target = event.target instanceof HTMLButtonElement ? event.target : event.currentTarget;
      target.setPointerCapture(event.pointerId);
    },
    onLostPointerCapture(event: PointerEvent<HTMLDivElement>) {
      if (event.isPrimary) start.current = null;
    },
    onPointerUp(event: PointerEvent<HTMLDivElement>) {
      if (!event.isPrimary || !start.current) return;
      const distance = start.current.x - event.clientX;
      if (Math.abs(distance) < Math.max(32, Math.abs(start.current.y - event.clientY))) return;
      swiped.current = true;
      switchBy(Math.sign(distance));
    },
    onClickCapture(event: React.MouseEvent<HTMLDivElement>) {
      if (swiped.current && event.detail > 0) event.stopPropagation();
    },
  };
}
