import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import FOG from 'vanta/dist/vanta.fog.min';
import './AnimatedBackground.css';


export default function AnimatedBackground() {
  const bgRef = useRef(null);
  const vantaRef = useRef(null);

  useEffect(() => {
    if (!bgRef.current) return;

    vantaRef.current = FOG({
      el: bgRef.current,
      THREE: THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      highlightColor: 0xff2a6d,  // Neon pink
      midtoneColor: 0x05d9e8,   // Neon blue
      lowlightColor: 0xd300c5,   // Neon purple
      baseColor: 0x0d0221,      // Dark purple
      blurFactor: 0.6,
      speed: 1.5,
      zoom: 0.8
    });

    return () => {
      if (vantaRef.current) {
        vantaRef.current.destroy();
      }
    };
  }, []);

  return <div ref={bgRef} className="vanta-container"></div>;
}