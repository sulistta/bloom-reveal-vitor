import { useEffect, useState } from 'react';

interface WaveBackgroundProps {
  mousePosition: { x: number; y: number };
}

const WaveBackground = ({ mousePosition }: WaveBackgroundProps) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Subtle response to mouse position
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    const offsetX = (mousePosition.x - centerX) / centerX * 20;
    const offsetY = (mousePosition.y - centerY) / centerY * 15;
    
    setOffset({ x: offsetX, y: offsetY });
  }, [mousePosition]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.03]">
      {/* Wave line 1 */}
      <svg
        className="absolute animate-wave"
        style={{
          top: '20%',
          left: '-10%',
          width: '120%',
          height: '200px',
          transform: `translate(${offset.x * 0.5}px, ${offset.y * 0.5}px)`,
          transition: 'transform 0.3s ease-out',
        }}
        viewBox="0 0 1200 200"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 100 Q 150 50, 300 100 T 600 100 T 900 100 T 1200 100"
          stroke="hsl(var(--foreground))"
          strokeWidth="2"
          fill="none"
        />
      </svg>

      {/* Wave line 2 */}
      <svg
        className="absolute animate-wave-delayed"
        style={{
          top: '45%',
          left: '-10%',
          width: '120%',
          height: '200px',
          transform: `translate(${offset.x * -0.3}px, ${offset.y * -0.3}px)`,
          transition: 'transform 0.3s ease-out',
        }}
        viewBox="0 0 1200 200"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 100 Q 200 150, 400 100 T 800 100 T 1200 100"
          stroke="hsl(var(--foreground))"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      {/* Wave line 3 */}
      <svg
        className="absolute animate-wave-slow"
        style={{
          top: '70%',
          left: '-10%',
          width: '120%',
          height: '200px',
          transform: `translate(${offset.x * 0.4}px, ${offset.y * 0.4}px)`,
          transition: 'transform 0.3s ease-out',
        }}
        viewBox="0 0 1200 200"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 100 Q 100 30, 250 100 T 500 100 T 750 100 T 1000 100 T 1200 100"
          stroke="hsl(var(--foreground))"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </div>
  );
};

export default WaveBackground;
