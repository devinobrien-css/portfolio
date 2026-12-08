import {
  PointerEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

const WIDTH = 288;
const HEIGHT = 180;
const GAP = 20;

const supportsHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * A small screenshot that follows the cursor while it is over an element.
 * Mouse only: touch and pen users never see it, and nothing depends on it.
 *
 *   const { bind, preview } = useHoverPreview(src);
 *   <li {...bind}>…{preview}</li>
 */
export const useHoverPreview = (src?: string) => {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const point = useRef({ x: 0, y: 0 });

  const place = (x: number, y: number) => {
    point.current = { x, y };
    const el = box.current;
    if (!el) return;
    // Sit below-right of the cursor; flip when that would leave the window.
    const left =
      x + GAP + WIDTH > window.innerWidth ? x - GAP - WIDTH : x + GAP;
    const top =
      y + GAP + HEIGHT > window.innerHeight ? y - GAP - HEIGHT : y + GAP;
    el.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  };

  // Position on the first frame, before paint, so it never flashes at 0,0.
  useLayoutEffect(() => {
    if (open) place(point.current.x, point.current.y);
  }, [open]);

  // Warm the cache so the first hover shows the image immediately.
  useEffect(() => {
    if (!src || !supportsHover()) return;
    const img = new Image();
    img.src = src;
  }, [src]);

  // Scrolling moves the row out from under a still cursor without a
  // pointerleave, so close on scroll.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('scroll', close, { passive: true });
    return () => window.removeEventListener('scroll', close);
  }, [open]);

  if (!src) return { bind: {}, preview: null };

  const bind = {
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !supportsHover()) return;
      point.current = { x: e.clientX, y: e.clientY };
      setOpen(true);
    },
    onPointerMove: (e: PointerEvent) => place(e.clientX, e.clientY),
    onPointerLeave: () => setOpen(false),
  };

  const card = (
    <div
      ref={box}
      aria-hidden
      className='pointer-events-none fixed left-0 top-0 z-50'
      style={{ width: WIDTH, height: HEIGHT }}
    >
      <div className='preview-in size-full overflow-hidden border border-rule bg-sunk'>
        <img
          src={src}
          alt=''
          className='size-full object-cover object-left-top'
        />
      </div>
    </div>
  );

  return { bind, preview: open ? createPortal(card, document.body) : null };
};
