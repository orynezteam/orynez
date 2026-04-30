"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function GlobalBackground() {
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
          highlightColor: 0xFECACA,
          midtoneColor: 0xDC2626,
          lowlightColor: 0x1C1917,
          baseColor: 0xFEF2F2,
          backgroundColor: 0xFFFFFF,
          blurFactor: 0.8, /* More blurred for background */
          speed: 0.8,      /* Slower/Calmer */
          zoom: 1.0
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
      className="global-vanta-bg"
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh', 
        zIndex: -2, 
        pointerEvents: 'none',
        opacity: 0.9 /* Increased to 70% visibility */
      }} 
    />
  );
}
