import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface InstancedBubblesProps {
  count?: number;
  spreadX?: number;
  spreadZ?: number;
  minY?: number;
  maxY?: number;
  color?: string;
}

/**
 * High-performance GPU-instanced floating soap bubbles.
 * Uses a single draw call regardless of bubble count.
 */
export const InstancedBubbles: React.FC<InstancedBubblesProps> = ({
  count = 48,
  spreadX = 18,
  spreadZ = 16,
  minY = 0.6,
  maxY = 8.5,
  color = '#D8F5FF',
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx + 1) * 13.37;
      return {
        x: ((Math.sin(seed * 1.7) * 0.5) * spreadX),
        y: minY + ((idx / count) * (maxY - minY)),
        z: ((Math.cos(seed * 2.3) * 0.5) * spreadZ),
        scale: 0.14 + (Math.abs(Math.sin(seed)) * 0.34),
        speed: 0.22 + (Math.abs(Math.cos(seed * 1.1)) * 0.35),
        phase: seed,
      };
    });
  }, [count, spreadX, spreadZ, minY, maxY]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.speed * clampedDelta;
      if (p.y > maxY) {
        p.y = minY;
      }

      dummy.position.set(
        p.x + Math.sin(t * 0.7 + p.phase) * 0.32,
        p.y,
        p.z + Math.cos(t * 0.6 + p.phase) * 0.32
      );
      const pulse = p.scale * (1 + Math.sin(t * 1.4 + p.phase) * 0.08);
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled>
      <sphereGeometry args={[1, 18, 18]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.08}
        metalness={0.05}
        transmission={0.78}
        transparent
        opacity={0.72}
        ior={1.33}
        iridescence={1}
        iridescenceIOR={1.35}
        clearcoat={1}
      />
    </instancedMesh>
  );
};
