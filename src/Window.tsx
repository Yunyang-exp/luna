import { useRef, useState, type PointerEvent, type ReactNode } from "react";

const TITLEBAR_HEIGHT = 28;
const MIN_VISIBLE = 120; // wider than the three buttons, so some bar is left to grab

// The lines of each button symbol, drawn on an 11 by 11 grid.
// M = start at x y, h = go across, v = go down, l = go diagonally, z = close
// the shape. The .5 puts a thin line in the middle of a pixel, to keep it sharp.
const SYMBOLS = {
  minimize: "M1 8.5h6 M1 9.5h6",
  maximize: "M.5 .5h10v10h-10z M.5 1.5h10",
  restore: "M.5 4.5h6v6h-6z M.5 5.5h6 M3.5 4v-3.5h7v7h-3.5 M3.5 1.5h7",
  close: "M1 1l9 9 M10 1l-9 9",
};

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
  const [isMaximized, setIsMaximized] = useState(false);
  const windowRef = useRef<HTMLDivElement>(null);
  // Where inside the window the pointer grabbed it. null = not dragging.
  const grabRef = useRef<{ x: number; y: number } | null>(null);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    const win = windowRef.current;
    const onButton = (event.target as Element).closest("button");
    if (!win || event.button !== 0 || onButton) return;

    // A maximized window, or any window on a phone, fills the desktop, so there
    // is nowhere to drag it.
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

  function toggleMaximized() {
    endDrag(); // in case the title bar is still being held
    onRaise(); // a mouse press already did this, but the keyboard does not
    setIsMaximized(!isMaximized);
  }

  // Maximizing leaves position alone, so restoring puts the window back.
  const placement = isMaximized
    ? { left: 0, top: 0, width: "100%", height: "100%" }
    : {
        // min() keeps the title bar in view if the browser is made smaller.
        left: `min(${position.x}px, 100% - ${MIN_VISIBLE}px)`,
        top: `min(${position.y}px, 100% - ${TITLEBAR_HEIGHT}px)`,
      };

  return (
    <div
      ref={windowRef}
      className="window"
      style={{
        ...placement,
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
          >
            <ButtonSymbol lines={SYMBOLS.minimize} />
          </button>
          <button
            type="button"
            className="tb-btn tb-btn--max"
            aria-label={isMaximized ? "Restore" : "Maximize"}
            onClick={toggleMaximized}
          >
            <ButtonSymbol lines={isMaximized ? SYMBOLS.restore : SYMBOLS.maximize} />
          </button>
          <button
            type="button"
            className="tb-btn tb-btn--close"
            aria-label="Close"
            onClick={onClose}
          >
            <ButtonSymbol lines={SYMBOLS.close} />
          </button>
        </div>
      </div>

      <div className="window-body">{children}</div>
    </div>
  );
}

function ButtonSymbol({ lines }: { lines: string }) {
  return (
    <svg className="tb-symbol" viewBox="0 0 11 11">
      <path d={lines} />
    </svg>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
