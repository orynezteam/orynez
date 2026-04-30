"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function HeroBackground() {
  const vantaRef = useRef<HTMLDivElement>(null);
  const [vantaEffect, setVantaEffect] = useState<any>(null);

  useEffect(() => {
    const initVanta = () => {
      if (!vantaEffect && (window as any).VANTA && vantaRef.current) {
        setVantaEffect((window as any).VANTA.FOG({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          highlightColor: 0xDDD6FE,
          midtoneColor: 0x7C3AED,
          lowlightColor: 0x1E1B4B,
          baseColor: 0xF5F3FF,
          backgroundColor: 0xFFFFFF,
          blurFactor: 0.6,
          speed: 1.2,
          zoom: 1.1
        }));
      }
    };

    const timer = setTimeout(initVanta, 500);

    return () => {
      clearTimeout(timer);
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div 
      ref={vantaRef} 
      className="hero-vanta-bg"
      style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: 0,
        pointerEvents: 'none' 
      }} 
    />
  );
}
