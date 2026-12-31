import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles as DreiSparkles } from '@react-three/drei';
import * as THREE from 'three';
import { InstancedBubbles } from '../environments/InstancedBubbles';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';

const PointerParallaxRig: React.FC = () => {
  const target = useRef(new THREE.Vector3(0, 0, 10));

  useFrame((state, delta) => {
    const clamped = Math.min(delta, 0.05);
    target.current.set(state.pointer.x * 0.9, state.pointer.y * 0.45, 10);
    state.camera.position.lerp(target.current, 1 - Math.exp(-3.2 * clamped));
    state.camera.lookAt(0, 0, 0);
  });

  return null;
};

interface WebGLBubbleOverlayProps {
  accentColor?: string;
}

/**
 * Transparent Three.js WebGL layer rendering realistic iridescent soap bubbles
 * and warm golden fairy-dust sparkles over the photorealistic Mamio Town cinema stage.
 * Automatically pauses off-screen via IntersectionObserver.
 */
export const WebGLBubbleOverlay: React.FC<WebGLBubbleOverlayProps> = ({
  accentColor = '#D8F5FF',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const webGLSupported = useWebGLSupport();
  const [isVisible, setIsVisible] = useState(true);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const check = () => setIsCompact(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.05,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (reducedMotion || !webGLSupported) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
    >
      <Canvas
        dpr={isCompact ? [1, 1.25] : [1, 1.6]}
        camera={{ position: [0, 0, 10], fov: 45 }}
        frameloop={isVisible ? 'always' : 'never'}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.1} color="#FFFFFF" />
        <directionalLight position={[6, 8, 8]} intensity={1.4} color="#FFE8B6" />
        <pointLight position={[-6, 3, 5]} intensity={1.2} color="#FF7BB0" />
        <pointLight position={[6, -2, 5]} intensity={1.2} color="#00C2FF" />

        <PointerParallaxRig />

        <InstancedBubbles
          count={isCompact ? 16 : 30}
          spreadX={15}
          spreadZ={5}
          minY={-4.5}
          maxY={5.5}
          color={accentColor}
        />

        <DreiSparkles
          count={isCompact ? 24 : 52}
          scale={[14, 7, 5]}
          size={2.8}
          speed={0.35}
          opacity={0.82}
          color="#FFE59E"
        />
      </Canvas>
    </div>
  );
};
