"use client";

import { useCallback, useEffect, useRef, useState, type DragEvent, type PointerEvent } from "react";

const INITIAL = { scrollable: false, atStart: true, atEnd: false, index: 0, count: 0 };

/** Distance à parcourir pour centrer un écran dans la rangée. */
function offset(rail: HTMLElement, item: Element) {
  const a = item.getBoundingClientRect();
  const b = rail.getBoundingClientRect();
  return a.left + a.width / 2 - (b.left + b.width / 2);
}

function nearest(rail: HTMLElement) {
  const gaps = Array.from(rail.children, (item) => Math.abs(offset(rail, item)));
  return gaps.indexOf(Math.min(...gaps));
}

/** État et commandes d'une rangée à défilement : position, précédent / suivant, glisser à la souris (le doigt reste natif). */
export function useRail() {
  const ref = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; left: number; index: number } | null>(null);
  const [state, setState] = useState(INITIAL);

  const sync = useCallback(() => {
    const rail = ref.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const scrollable = max > 2 && getComputedStyle(rail).overflowX !== "visible";
    const atEnd = rail.scrollLeft >= max - 2;
    const atStart = rail.scrollLeft <= 2;
    const count = rail.children.length;
    const index = atStart ? 0 : atEnd ? count - 1 : nearest(rail);
    setState({ scrollable, atStart, atEnd, index, count });
  }, []);

  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    sync();
    rail.addEventListener("scroll", sync, { passive: true });
    const observer = new ResizeObserver(sync);
    observer.observe(rail);
    return () => {
      rail.removeEventListener("scroll", sync);
      observer.disconnect();
    };
  }, [sync]);

  const show = (index: number) => {
    const rail = ref.current;
    const item = rail?.children[Math.max(0, Math.min(index, rail.children.length - 1))];
    if (rail && item) rail.scrollBy({ left: offset(rail, item), behavior: "smooth" });
  };

  const release = () => {
    const rail = ref.current;
    const from = start.current;
    if (!rail || !from) return;
    start.current = null;
    const moved = rail.scrollLeft - from.left;
    const index = nearest(rail);
    // un glissement court change tout de même d'écran
    show(index === from.index && Math.abs(moved) > 40 ? index + Math.sign(moved) : index);
    window.setTimeout(() => (rail.style.scrollSnapType = ""), 500);
  };

  const drag = {
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      const rail = ref.current;
      if (!rail || !state.scrollable || event.pointerType !== "mouse" || event.button !== 0) return;
      rail.setPointerCapture(event.pointerId);
      rail.style.scrollSnapType = "none";
      start.current = { x: event.clientX, left: rail.scrollLeft, index: nearest(rail) };
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      if (ref.current && start.current) ref.current.scrollLeft = start.current.left - (event.clientX - start.current.x);
    },
    onPointerUp: release,
    onPointerCancel: release,
    onDragStart: (event: DragEvent) => event.preventDefault(),
  };

  return { ref, state, go: (step: number) => show(state.index + step), drag };
}
