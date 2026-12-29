import { useRef, useState, type PointerEvent, type ReactNode } from "react";

const TITLEBAR_HEIGHT = 28;
const MIN_VISIBLE = 120; // wider than the three buttons, so some bar is left to grab

interface WindowProps {
  title: string;
  initialPosition: { x: number; y: number };
  zIndex: number;
  isMinimized: boolean;
  onRaise: () => void;
  onMinimize: () => void;
  onClose: () => void;
  children: ReactNode;
}

export default function Window({
  title,
  initialPosition,
  zIndex,
  isMinimized,
  onRaise,
  onMinimize,
  onClose,
  children,
}: WindowProps) {
  const [position, setPosition] = useState(initialPosition);
  const windowRef = useRef<HTMLDivElement>(null);
  // Where inside the window the pointer grabbed it. null = not dragging.
  const grabRef = useRef<{ x: number; y: number } | null>(null);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    const win = windowRef.current;
    const onButton = (event.target as Element).closest("button");
    if (!win || event.button !== 0 || onButton) return;

    // On phones the window fills the desktop, so there is nowhere to drag it.
    if (win.offsetWidth === win.parentElement?.clientWidth) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    grabRef.current = {
      x: event.clientX - win.offsetLeft,
      y: event.clientY - win.offsetTop,
    };
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const grab = grabRef.current;
    const win = windowRef.current;
    const desktop = win?.parentElement;
    if (!grab || !win || !desktop) return;

    // Keep part of the title bar on the desktop, so it can be grabbed again.
    setPosition({
      x: clamp(
        event.clientX - grab.x,
        MIN_VISIBLE - win.offsetWidth,
        desktop.clientWidth - MIN_VISIBLE,
      ),
      y: clamp(
        event.clientY - grab.y,
        0,
        desktop.clientHeight - TITLEBAR_HEIGHT,
      ),
    });
  }

  function endDrag() {
    grabRef.current = null;
  }

  return (
    <div
      ref={windowRef}
      className="window"
      style={{
        // min() keeps the title bar in view if the browser is made smaller.
        left: `min(${position.x}px, 100% - ${MIN_VISIBLE}px)`,
        top: `min(${position.y}px, 100% - ${TITLEBAR_HEIGHT}px)`,
        zIndex,
        // Hidden, not removed, so the window remembers its position.
        display: isMinimized ? "none" : undefined,
      }}
      onPointerDown={onRaise}
    >
      <div
        className="titlebar"
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <div className="titlebar-icon" />
        <span className="titlebar-text">{title}</span>
        <div className="titlebar-buttons">
          <button
            type="button"
            className="tb-btn tb-btn--min"
            aria-label="Minimize"
            onClick={onMinimize}
          />
          <button type="button" className="tb-btn tb-btn--max" aria-label="Maximize" />
          <button
            type="button"
            className="tb-btn tb-btn--close"
            aria-label="Close"
            onClick={onClose}
          />
        </div>
      </div>

      <div className="window-body">{children}</div>
    </div>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
