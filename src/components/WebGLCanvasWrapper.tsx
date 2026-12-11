import { Component, ReactNode, useEffect, useRef, useState } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface WebGLCanvasWrapperProps {
  children: ReactNode;
  fallback: ReactNode;
  hasWebGL: boolean;
  className?: string;
  alwaysMount?: boolean;
}

export function WebGLCanvasWrapper({
  children,
  fallback,
  hasWebGL,
  className = 'absolute inset-0 pointer-events-none',
  alwaysMount = false,
}: WebGLCanvasWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(alwaysMount);

  useEffect(() => {
    if (alwaysMount) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '350px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [alwaysMount]);

  return (
    <div ref={containerRef} className={className}>
      {!hasWebGL ? (
        fallback
      ) : inView ? (
        <CanvasErrorBoundary fallback={fallback}>{children}</CanvasErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

