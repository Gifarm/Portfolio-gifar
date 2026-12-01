"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useLanguage } from "@/components/language-provider";

type Point = { x: number; y: number };

const STORAGE_KEY = "gifar-sticker-position";
const EDGE = 12;

function readSaved(): Point | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (
      typeof value === "object" &&
      value !== null &&
      "x" in value &&
      "y" in value &&
      typeof value.x === "number" &&
      typeof value.y === "number" &&
      Number.isFinite(value.x) &&
      Number.isFinite(value.y)
    ) {
      return { x: value.x, y: value.y };
    }
  } catch {
    // Private windows and cleared storage simply get the default spot.
  }
  return null;
}

function writeSaved(point: Point) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(point));
  } catch {
    // The sticker still works for this visit.
  }
}

export default function Sticker() {
  const { t } = useLanguage();
  const ref = useRef<HTMLButtonElement>(null);
  const posRef = useRef<Point | null>(null);
  const movedRef = useRef(false);
  const drag = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    origin: Point;
  } | null>(null);
  const settleTimer = useRef<number | null>(null);

  const [pos, setPos] = useState<Point | null>(null);
  const [ready, setReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [moved, setMoved] = useState(false);
  const [settling, setSettling] = useState(false);

  const clamp = useCallback((point: Point): Point => {
    const el = ref.current;
    if (!el) return point;
    const maxX = Math.max(
      EDGE,
      document.documentElement.clientWidth - el.offsetWidth - EDGE,
    );
    const maxY = Math.max(
      EDGE,
      document.documentElement.scrollHeight - el.offsetHeight - EDGE,
    );
    return {
      x: Math.min(Math.max(point.x, EDGE), maxX),
      y: Math.min(Math.max(point.y, EDGE), maxY),
    };
  }, []);

  /** The sticker starts stuck to the top-right of the hero, or under it on phones. */
  const defaultPosition = useCallback((): Point => {
    const el = ref.current;
    const hero = document.getElementById("home");
    if (!el || !hero) return { x: 24, y: 120 };

    const rect = hero.getBoundingClientRect();
    const desktop = window.matchMedia("(min-width: 640px)").matches;
    const pad = desktop ? 32 : 24;
    const x = rect.right + window.scrollX - pad - el.offsetWidth;
    const y = desktop
      ? rect.top + window.scrollY + 8
      : rect.bottom + window.scrollY - 16 - el.offsetHeight;

    return clamp({ x, y });
  }, [clamp]);

  const apply = useCallback((point: Point, save = false) => {
    posRef.current = point;
    setPos(point);
    if (save) writeSaved(point);
  }, []);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const saved = readSaved();
    const initial = saved ? clamp(saved) : defaultPosition();

    posRef.current = initial;
    setPos(initial);
    setMoved(Boolean(saved));
    movedRef.current = Boolean(saved);
    setReady(true);
  }, [clamp, defaultPosition]);

  useEffect(() => {
    if (!ready) return;

    function onResize() {
      const next = movedRef.current
        ? clamp(posRef.current ?? defaultPosition())
        : defaultPosition();
      posRef.current = next;
      setPos(next);
    }

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [ready, clamp, defaultPosition]);

  useEffect(
    () => () => {
      if (settleTimer.current) window.clearTimeout(settleTimer.current);
    },
    [],
  );

  function beginDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const origin = posRef.current;
    if (!origin) return;

    event.currentTarget.focus({ preventScroll: true });
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);

    if (settleTimer.current) window.clearTimeout(settleTimer.current);
    drag.current = {
      pointerId: event.pointerId,
      startX: event.pageX,
      startY: event.pageY,
      origin,
    };
    setDragging(true);
    setSettling(false);
  }

  function moveDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current || current.pointerId !== event.pointerId) return;

    apply(
      clamp({
        x: current.origin.x + event.pageX - current.startX,
        y: current.origin.y + event.pageY - current.startY,
      }),
    );
  }

  function endDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current || current.pointerId !== event.pointerId) return;

    drag.current = null;
    setDragging(false);

    const final = posRef.current;
    const dragged = final
      ? Math.hypot(final.x - current.origin.x, final.y - current.origin.y) > 3
      : false;

    if (dragged && final) {
      writeSaved(final);
      movedRef.current = true;
      setMoved(true);
      setSettling(true);
      settleTimer.current = window.setTimeout(() => setSettling(false), 340);
    }

    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Capture may already be gone.
    }
  }

  function reset() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // No storage, still reset for this visit.
    }
    if (settleTimer.current) window.clearTimeout(settleTimer.current);
    setDragging(false);
    setSettling(false);
    setMoved(false);
    movedRef.current = false;
    apply(defaultPosition());
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    const current = posRef.current;
    if (!current) return;

    if (event.key === "Home") {
      event.preventDefault();
      reset();
      return;
    }

    const step = event.shiftKey ? 40 : 12;
    let dx = 0;
    let dy = 0;

    if (event.key === "ArrowLeft") dx = -step;
    else if (event.key === "ArrowRight") dx = step;
    else if (event.key === "ArrowUp") dy = -step;
    else if (event.key === "ArrowDown") dy = step;
    else return;

    event.preventDefault();
    const next = clamp({ x: current.x + dx, y: current.y + dy });
    apply(next, true);
    movedRef.current = true;
    setMoved(true);
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-label={t.sticker.aria}
      onPointerDown={beginDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDoubleClick={reset}
      onKeyDown={handleKeyDown}
      onDragStart={(event) => event.preventDefault()}
      data-dragging={dragging ? "true" : "false"}
      data-settling={settling ? "true" : "false"}
      className="sticker group absolute z-30 w-[104px] cursor-grab touch-none select-none text-left print:hidden"
      style={{
        left: pos ? `${pos.x}px` : 0,
        top: pos ? `${pos.y}px` : 0,
        opacity: ready ? 1 : 0,
        visibility: ready ? "visible" : "hidden",
      }}
    >
      <span className="sticker-face block rounded-[15px] border border-line bg-white p-[6px]">
        <Image
          src="/pakealmet.webp"
          alt=""
          width={92}
          height={92}
          draggable={false}
          className="h-[92px] w-full rounded-[10px] object-cover object-top grayscale transition-[filter] duration-300 group-hover:grayscale-0"
        />
        <span className="mt-1 flex h-5 items-center justify-center font-mono text-[8px] uppercase leading-none tracking-[0.22em] text-ink">
          GIFAR
        </span>
      </span>

      {!moved && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-4 -top-2 -rotate-3 rounded-full border border-line bg-white px-2 py-[3px] font-mono text-[8px] uppercase leading-none tracking-[0.16em] text-ink-muted shadow-sm"
        >
          {t.sticker.hint}
        </span>
      )}
    </button>
  );
}
