import { useEffect, useState, useCallback } from 'react';
import BlobCursor from '@/components/BlobCursor';
import WaveBackground from '@/components/WaveBackground';
import SocialIcons from '@/components/SocialIcons';
import headshotNormal from '@/assets/headshot-normal.png';
import headshotReveal from '@/assets/headshot-reveal.png';

const Index = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });
  const [isHoveringBlob, setIsHoveringBlob] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });

    // Calculate parallax offset based on mouse position
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    const offsetX = (e.clientX - centerX) / centerX * -15;
    const offsetY = (e.clientY - centerY) / centerY * -15;
    
    setParallaxOffset({ x: offsetX, y: offsetY });

    // Check if blob is hovering over text elements
    const blobRadius = 140;
    const textElements = document.querySelectorAll('[data-invertible]');
    
    textElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const elCenterX = rect.left + rect.width / 2;
      const elCenterY = rect.top + rect.height / 2;
      
      const distance = Math.sqrt(
        Math.pow(e.clientX - elCenterX, 2) + Math.pow(e.clientY - elCenterY, 2)
      );

      if (distance < blobRadius + Math.max(rect.width, rect.height) / 2) {
        el.classList.add('text-inverted');
      } else {
        el.classList.remove('text-inverted');
      }
    });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-background cursor-none">
      {/* Wave background */}
      <WaveBackground mousePosition={mousePosition} />

      {/* Main headshot background */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center">
        <img
          src={headshotNormal}
          alt="Vítor portrait"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Blob cursor with reveal effect */}
      <BlobCursor revealImageSrc={headshotReveal} />

      {/* Name - Top Left */}
      <div
        className="fixed top-8 left-8 md:top-12 md:left-12 z-30 parallax-element"
        style={{
          transform: `translate(${parallaxOffset.x * 0.5}px, ${parallaxOffset.y * 0.5}px)`,
        }}
      >
        <h1
          data-invertible
          className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.9] tracking-tight text-foreground transition-colors duration-300"
        >
          <span className="block">Vítor</span>
          <span className="block">Ferraz</span>
        </h1>
      </div>

      {/* Portfolio Link - Top Right */}
      <div
        className="fixed top-8 right-8 md:top-12 md:right-12 z-30 parallax-element"
        style={{
          transform: `translate(${parallaxOffset.x * -0.5}px, ${parallaxOffset.y * 0.5}px)`,
        }}
      >
        <a
          href="#portfolio"
          data-invertible
          className="font-display text-lg md:text-xl text-foreground hover:text-muted-foreground transition-colors duration-300 relative group"
        >
          Portfolio
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
        </a>
      </div>

      {/* Social Icons - Bottom Right */}
      <div
        className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-30 parallax-element"
        style={{
          transform: `translate(${parallaxOffset.x * -0.3}px, ${parallaxOffset.y * -0.3}px)`,
        }}
      >
        <div data-invertible>
          <SocialIcons />
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 opacity-50"
        style={{
          transform: `translateX(-50%) translateY(${parallaxOffset.y * 0.2}px)`,
        }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-foreground/30 to-foreground/10" />
      </div>
    </main>
  );
};

export default Index;
