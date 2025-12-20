'use client';

import { useState, useRef, useEffect, useCallback, ReactElement } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Power } from 'lucide-react';

export default function IntroScreen() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showStars, setShowStars] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [stars, setStars] = useState<ReactElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const galaxyRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const powerButtonRef = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Initial entrance animation
    gsap.fromTo(containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 }
    );
    
    // Animate power button entrance
    if (powerButtonRef.current) {
      gsap.fromTo(powerButtonRef.current,
        { opacity: 0, scale: 0.5, rotation: -180 },
        { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.7)", delay: 0.3 }
      );
    }
  }, []);

  const triggerFullscreen = useCallback(async () => {
    if (isAnimating || !galaxyRef.current || !starsRef.current) return;
    
    setIsAnimating(true);
    setShowStars(true);

    // First, animate stars appearing
    const stars = starsRef.current.querySelectorAll('.star');
    const timeline = gsap.timeline();

    // Animate stars appearing from center
    stars.forEach((star, index) => {
      const angle = (index / stars.length) * Math.PI * 2;
      const radius = 300 + Math.random() * 200;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      
      // Set initial position at center
      gsap.set(star, { 
        x: 0, 
        y: 0, 
        opacity: 0,
        scale: 0
      });
      
      // Animate stars expanding outward
      timeline.to(star, {
        x: -x,
        y: -y,
        opacity: Math.random() * 0.8 + 0.2,
        scale: 1,
        duration: 1,
        ease: "power2.out"
      }, 0);
    });

    // Then animate stars swirling inward
    timeline.to(stars, {
      x: 0,
      y: 0,
      opacity: 0.3,
      duration: 0.8,
      ease: "power2.in"
    }, 1.2);

    // Animate galaxy shrinking and rotating
    timeline.to(galaxyRef.current, {
      scale: 0.1,
      rotation: 360,
      opacity: 0,
      duration: 1.5,
      ease: "power3.in"
    }, 1.5);

    // Animate container shrinking
    timeline.to(containerRef.current, {
      scale: 0.01,
      opacity: 0,
      duration: 1.2,
      ease: "power4.in"
    }, 1.8);

    // Request fullscreen
    timeline.call(() => {
      (async () => {
        try {
          const element = document.documentElement;
          if (element.requestFullscreen) {
            await element.requestFullscreen();
          } else if ((element as any).webkitRequestFullscreen) {
            await (element as any).webkitRequestFullscreen();
          } else if ((element as any).msRequestFullscreen) {
            await (element as any).msRequestFullscreen();
          }
        } catch (error) {
          console.error('Error entering fullscreen:', error);
        }
      })();
    }, [], 2.5);

    // Hide intro screen after animation
    timeline.to(containerRef.current, {
      display: 'none',
      duration: 0,
      onComplete: () => {
        setIsVisible(false);
        setIsAnimating(false);
        setShowStars(false);
      }
    }, 3);
  }, [isAnimating]);

  const handlePowerClick = () => {
    triggerFullscreen();
  };

  // Listen for fullscreen exit
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFullscreen = !!(
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).msFullscreenElement
      );

      if (!isFullscreen && !isVisible) {
        // User exited fullscreen, show intro screen again
        setIsVisible(true);
        setShowStars(false);
        setIsAnimating(false);
        
        if (containerRef.current) {
          containerRef.current.style.display = 'flex';
          gsap.to(containerRef.current, {
            opacity: 1,
            scale: 1,
            duration: 0.5
          });
        }
        
        // Reset power button
        if (powerButtonRef.current) {
          gsap.to(powerButtonRef.current, {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.5
          });
        }
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('msfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('msfullscreenchange', handleFullscreenChange);
    };
  }, [isVisible]);

  // Generate stars for galaxy only on client side to avoid hydration mismatch
  useEffect(() => {
    const generatedStars = [];
    for (let i = 0; i < 200; i++) {
      generatedStars.push(
        <div
          key={i}
          className="star absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${50 + (Math.random() - 0.5) * 20}%`,
            top: `${50 + (Math.random() - 0.5) * 20}%`,
            opacity: Math.random() * 0.8 + 0.2,
            boxShadow: `0 0 ${Math.random() * 4 + 2}px white`
          }}
        />
      );
    }
    setStars(generatedStars);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-9999 flex-center flex-col gap-8"
      style={{ 
        display: 'flex',
        background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0f0f1e 50%, #000000 100%)'
      }}
    >
      {/* Galaxy background */}
      <div
        ref={galaxyRef}
        className="absolute inset-0 flex-center"
        style={{ transformOrigin: 'center center' }}
      >
        {/* Cosmic dust clouds - only show when stars are visible */}
        {showStars && (
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              background: 'radial-gradient(ellipse 80% 50% at 30% 40%, rgba(100,150,255,0.15) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 70% 60%, rgba(150,200,255,0.1) 0%, transparent 50%)'
            }}
          />
        )}
        <div
          ref={starsRef}
          className="relative w-full h-full"
          style={{ opacity: showStars ? 1 : 0 }}
        >
          {stars}
        </div>
        {/* Central glowing core - galaxy center - only show when stars are visible */}
        {showStars && (
          <div 
            className="absolute w-40 h-40 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(150,200,255,0.2) 30%, rgba(100,150,255,0.1) 60%, transparent 100%)'
            }}
          />
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 flex-center flex-col gap-8">
        <button
          ref={powerButtonRef}
          className="power-button w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex-center shadow-2xl hover:bg-white/20 hover:shadow-blue-500/40 transition-all hover:scale-110 active:scale-95 group"
          onClick={handlePowerClick}
        >
          <Power className="w-12 h-12 text-white group-hover:rotate-90 transition-transform duration-300" strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}

