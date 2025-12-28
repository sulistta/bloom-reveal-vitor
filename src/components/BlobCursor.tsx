import { useEffect, useRef, useState } from 'react';

interface BlobCursorProps {
  revealImageSrc: string;
}

const BlobCursor = ({ revealImageSrc }: BlobCursorProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: -300, y: -300 });
  const targetRef = useRef({ x: -300, y: -300 });
  const rafRef = useRef<number>();

  const blobSize = 280;

  useEffect(() => {
    const animate = () => {
      // Smooth interpolation
      const ease = 0.12;
      positionRef.current.x += (targetRef.current.x - positionRef.current.x) * ease;
      positionRef.current.y += (targetRef.current.y - positionRef.current.y) * ease;

      if (containerRef.current) {
        containerRef.current.style.clipPath = `circle(${blobSize / 2}px at ${positionRef.current.x}px ${positionRef.current.y}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };

      // Update text inversion
      const textElements = document.querySelectorAll('[data-invertible]');
      textElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const elCenterX = rect.left + rect.width / 2;
        const elCenterY = rect.top + rect.height / 2;
        
        const distance = Math.sqrt(
          Math.pow(e.clientX - elCenterX, 2) + Math.pow(e.clientY - elCenterY, 2)
        );

        if (distance < blobSize / 2 + Math.max(rect.width, rect.height) / 2) {
          el.classList.add('text-inverted');
        } else {
          el.classList.remove('text-inverted');
        }
      });
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => {
      setIsVisible(false);
      targetRef.current = { x: -300, y: -300 };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-20 will-change-[clip-path]"
      style={{
        clipPath: 'circle(0px at -300px -300px)',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.2s ease',
      }}
    >
      <img
        src={revealImageSrc}
        alt="Revealed portrait"
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
};

export default BlobCursor;
