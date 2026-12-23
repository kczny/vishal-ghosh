import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

const MIN_ZOOM = 1;
const MAX_ZOOM = 5;
const STEP = 1.5;

export interface ViewerScreen {
  src: string;
  title: string;
  alt: string;
}

interface ViewerProps {
  screens: ViewerScreen[];
  index: number;
  onIndexChange: (index: number) => void;
}

const BUTTON =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-35';

/** Full-screen viewer. Render inside a Dialog.Root. Click to zoom, drag to move. */
export default function ScreenViewer({ screens, index, onIndexChange }: ViewerProps) {
  const pane = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const anchor = useRef<{ fx: number; fy: number; x: number; y: number } | null>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const moved = useRef(false);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const screen = screens[index];

  // Keep the point that was zoomed under the pointer.
  useLayoutEffect(() => {
    const point = anchor.current;
    anchor.current = null;
    if (!point || !pane.current || !image.current) return;
    const rect = image.current.getBoundingClientRect();
    pane.current.scrollLeft += rect.left + point.fx * rect.width - point.x;
    pane.current.scrollTop += rect.top + point.fy * rect.height - point.y;
  }, [zoom]);

  const zoomTo = (next: number, x?: number, y?: number) => {
    const area = pane.current?.getBoundingClientRect();
    const rect = image.current?.getBoundingClientRect();
    if (area && rect) {
      const px = x ?? area.left + area.width / 2;
      const py = y ?? area.top + area.height / 2;
      anchor.current = { fx: (px - rect.left) / rect.width, fy: (py - rect.top) / rect.height, x: px, y: py };
    }
    setZoom(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next)));
  };

  const go = (offset: number) => {
    setZoom(MIN_ZOOM);
    onIndexChange((index + offset + screens.length) % screens.length);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === '+' || event.key === '=') zoomTo(zoom * STEP);
    else if (event.key === '-') zoomTo(zoom / STEP);
    else if (event.key === 'ArrowRight' && zoom === MIN_ZOOM) go(1);
    else if (event.key === 'ArrowLeft' && zoom === MIN_ZOOM) go(-1);
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    moved.current = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || !pane.current) return;
    drag.current = { x: event.clientX, y: event.clientY, left: pane.current.scrollLeft, top: pane.current.scrollTop };
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start || !pane.current) return;
    if (event.buttons === 0) {
      drag.current = null;
      return;
    }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.hypot(dx, dy) > 5) moved.current = true;
    pane.current.scrollLeft = start.left - dx;
    pane.current.scrollTop = start.top - dy;
  };

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[60] bg-[#1b1510] data-[state=open]:animate-in data-[state=open]:fade-in-0" />
      <Dialog.Content
        data-lenis-prevent=""
        onKeyDown={onKeyDown}
        className="viewer fixed inset-0 z-[60] flex flex-col text-paper outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <div className="min-w-0">
            <Dialog.Title className="truncate font-display text-[1.25rem] leading-tight">{screen.title}</Dialog.Title>
            <Dialog.Description className="text-[14px] text-paper/75">Click to zoom, drag to move</Dialog.Description>
          </div>
          <Dialog.Close className={BUTTON} aria-label="Close">
            <X className="h-5 w-5" aria-hidden="true" />
          </Dialog.Close>
        </div>

        <div
          ref={pane}
          className={`min-h-0 flex-1 overflow-auto overscroll-contain ${zoom > MIN_ZOOM ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={() => (drag.current = null)}
        >
          <div className="grid min-h-full w-max min-w-full place-items-center">
            <img
              ref={image}
              src={screen.src}
              alt={screen.alt}
              draggable={false}
              onClick={(event) => {
                if (moved.current) return;
                zoomTo(zoom > MIN_ZOOM ? MIN_ZOOM : 2.25, event.clientX, event.clientY);
              }}
              className="block h-auto max-w-none select-none"
              style={{ width: `calc(min(100vw - 2rem, (100svh - 10rem) * 1.6) * ${zoom})` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 px-4 py-3">
          <button type="button" className={BUTTON} onClick={() => go(-1)} aria-label="Previous screenshot">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" className={BUTTON} onClick={() => zoomTo(zoom / STEP)} disabled={zoom <= MIN_ZOOM} aria-label="Zoom out">
            <ZoomOut className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="w-14 text-center text-[15px] tabular-nums" aria-live="polite">
            {Math.round(zoom * 100)}%
          </span>
          <button type="button" className={BUTTON} onClick={() => zoomTo(zoom * STEP)} disabled={zoom >= MAX_ZOOM} aria-label="Zoom in">
            <ZoomIn className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" className={BUTTON} onClick={() => go(1)} aria-label="Next screenshot">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
