import { useEffect, useRef, useState, useCallback } from 'react';

interface BlobPosition {
  x: number;
  y: number;
  scale: number;
  opacity: number;
}

interface BlobCursorProps {
  revealImageSrc: string;
}

const BlobCursor = ({ revealImageSrc }: BlobCursorProps) => {
  const [position, setPosition] = useState({ x: -200, y: -200 });
  const [isVisible, setIsVisible] = useState(false);
  const [trails, setTrails] = useState<BlobPosition[]>([]);
  const lastPosition = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>();
  const trailIdRef = useRef(0);

  const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor;
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const targetX = e.clientX;
    const targetY = e.clientY;

    // Calculate velocity for trail effect
    const dx = targetX - lastPosition.current.x;
    const dy = targetY - lastPosition.current.y;
    const velocity = Math.sqrt(dx * dx + dy * dy);

    // Add trail blob based on velocity
    if (velocity > 15) {
      const newTrail: BlobPosition = {
        x: lastPosition.current.x,
        y: lastPosition.current.y,
        scale: Math.min(0.6, velocity * 0.01),
        opacity: 0.6,
      };
      setTrails(prev => [...prev.slice(-5), newTrail]);
    }

    lastPosition.current = { x: targetX, y: targetY };

    // Smooth follow with lerp
    const animate = () => {
      setPosition(prev => ({
        x: lerp(prev.x, targetX, 0.12),
        y: lerp(prev.y, targetY, 0.12),
      }));
      animationRef.current = requestAnimationFrame(animate);
    };

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    animationRef.current = requestAnimationFrame(animate);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsVisible(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsVisible(false);
    setPosition({ x: -200, y: -200 });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseenter', handleMouseEnter);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [handleMouseMove, handleMouseEnter, handleMouseLeave]);

  // Fade out trails
  useEffect(() => {
    const interval = setInterval(() => {
      setTrails(prev =>
        prev
          .map(trail => ({
            ...trail,
            opacity: trail.opacity - 0.08,
            scale: trail.scale * 0.95,
          }))
          .filter(trail => trail.opacity > 0)
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const blobSize = 280;

  return (
    <>
      {/* SVG Filter for gooey effect */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Reveal layer with clip mask */}
      <div
        className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
        style={{
          clipPath: isVisible
            ? `circle(${blobSize / 2}px at ${position.x}px ${position.y}px)`
            : 'circle(0px at 0px 0px)',
          transition: 'clip-path 0.15s cubic-bezier(0.25, 0.1, 0.25, 1)',
        }}
      >
        <img
          src={revealImageSrc}
          alt="Revealed portrait"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Trail blobs - these also reveal the image */}
      {trails.map((trail, index) => (
        <div
          key={`trail-${index}-${trail.x}-${trail.y}`}
          className="fixed pointer-events-none z-20 overflow-hidden rounded-full"
          style={{
            left: trail.x - (blobSize * trail.scale) / 2,
            top: trail.y - (blobSize * trail.scale) / 2,
            width: blobSize * trail.scale,
            height: blobSize * trail.scale,
            opacity: trail.opacity,
            transition: 'opacity 0.1s ease-out',
          }}
        >
          <img
            src={revealImageSrc}
            alt=""
            className="w-screen h-screen object-cover object-center"
            style={{
              position: 'absolute',
              left: -(trail.x - (blobSize * trail.scale) / 2),
              top: -(trail.y - (blobSize * trail.scale) / 2),
            }}
          />
        </div>
      ))}

      {/* Main blob shape indicator (subtle glow) */}
      <div
        className={`fixed pointer-events-none z-10 rounded-full animate-blob-morph mix-blend-difference transition-opacity duration-300 ${
          isVisible ? 'opacity-5' : 'opacity-0'
        }`}
        style={{
          left: position.x - blobSize / 2,
          top: position.y - blobSize / 2,
          width: blobSize,
          height: blobSize,
          background: 'hsl(var(--foreground))',
        }}
      />
    </>
  );
};

export default BlobCursor;
