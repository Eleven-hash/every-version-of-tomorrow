import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  disabled?: boolean;
}

export function CustomCursor({ disabled = false }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [variant, setVariant] = useState<'default' | 'pointer' | 'view'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (disabled) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorTarget) {
        const mode = cursorTarget.dataset.cursor;
        if (mode === 'view') {
          setVariant('view');
          setLabel(cursorTarget.dataset.cursorLabel || 'VIEW');
        } else {
          setVariant('pointer');
          setLabel('');
        }
      } else if (target?.closest('a, button, input, select, textarea, [role="button"]')) {
        setVariant('pointer');
        setLabel('');
      } else {
        setVariant('default');
        setLabel('');
      }
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, [disabled, visible]);

  if (disabled) return null;

  return (
    <>
      {/* Burgundy + Champagne light-following ambient aura */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden md:block -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500"
        style={{
          width: 340,
          height: 340,
          opacity: visible ? 0.16 : 0,
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--theme-champagne) 36%, transparent) 0%, color-mix(in srgb, var(--theme-wine-burgundy) 14%, transparent) 42%, transparent 72%)',
        }}
      />

      {/* Outer ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:flex items-center justify-center -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color,opacity] duration-200"
        style={{
          opacity: visible ? 1 : 0,
          width: variant === 'view' ? 68 : variant === 'pointer' ? 44 : 30,
          height: variant === 'view' ? 68 : variant === 'pointer' ? 44 : 30,
          borderColor:
            variant === 'default'
              ? 'rgba(210, 181, 140, 0.45)'
              : 'rgba(234, 224, 216, 0.9)',
          backgroundColor:
            variant === 'view'
              ? 'rgba(26, 10, 17, 0.82)'
              : variant === 'pointer'
              ? 'rgba(100, 28, 53, 0.22)'
              : 'transparent',
          backdropFilter: variant === 'view' ? 'blur(6px)' : 'none',
        }}
      >
        {label && (
          <span className="text-[9px] tracking-[0.22em] uppercase text-[#EAE0D8] font-medium">
            {label}
          </span>
        )}
      </div>

      {/* Inner dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[91] hidden md:block -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D2B58C] transition-opacity duration-200"
        style={{
          width: variant === 'view' ? 0 : 4,
          height: variant === 'view' ? 0 : 4,
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
