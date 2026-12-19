"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Icon } from "./Icon";

/**
 * "Glisser pour valider": the one signature gesture, used only to mark the mission of the day as done.
 * Drag the lime handle to the end; Enter or Space on the handle also confirms (keyboard / screen readers).
 * On success it sets data-done="true" on the closest [data-mission] card, whose CSS shows the done state.
 */
export function SwipeConfirm({ label, doneLabel }: { label: string; doneLabel: string }) {
  const track = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLButtonElement>(null);
  const start = useRef<number | null>(null);
  const [done, setDone] = useState(false);

  const room = () => (track.current && handle.current ? track.current.clientWidth - handle.current.offsetWidth - 8 : 0);
  const move = (x: number) => {
    if (handle.current) handle.current.style.transform = `translateX(${x}px)`;
  };
  const finish = () => {
    move(room());
    setDone(true);
    track.current?.closest("[data-mission]")?.setAttribute("data-done", "true");
  };

  function onDown(e: PointerEvent<HTMLButtonElement>) {
    if (done) return;
    start.current = e.clientX;
    handle.current?.classList.remove("is-back");
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onMove(e: PointerEvent<HTMLButtonElement>) {
    if (start.current === null) return;
    move(Math.max(0, Math.min(room(), e.clientX - start.current)));
  }
  function onUp(e: PointerEvent<HTMLButtonElement>) {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    start.current = null;
    if (dx >= room() * 0.9) finish();
    else {
      handle.current?.classList.add("is-back");
      move(0);
    }
  }

  return (
    <div ref={track} className="ml-swipe" data-swipe>
      <span className="ml-swipe__label" data-swipe-label>
        {done ? doneLabel : label}
      </span>
      <button
        ref={handle}
        type="button"
        className="ml-swipe__handle"
        aria-label={label}
        aria-pressed={done}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={(e) => {
          if (!done && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            finish();
          }
        }}
      >
        <Icon name="chevrons" className="size-6" strokeWidth={2.5} />
      </button>
    </div>
  );
}
