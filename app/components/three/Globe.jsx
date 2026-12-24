"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const GOLD = "#ffcd29";

/** Even point distribution on a unit sphere (Fibonacci lattice). */
function fibonacciSphere(count, radius) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }
  return pts;
}

/**
 * The core globe: a faint wireframe icosphere, a darker inner shell for depth,
 * and a field of glowing surface dots. Gently breathes via emissive pulse.
 */
export default function Globe({ radius = 1.4 }) {
  const dotsRef = useRef();

  const dotGeometry = useMemo(() => {
    const positions = fibonacciSphere(420, radius * 1.002);
    const geo = new THREE.BufferGeometry();
    geo.setFromPoints(positions);
    return geo;
  }, [radius]);

  useFrame((state) => {
    if (dotsRef.current) {
      const t = state.clock.elapsedTime;
      dotsRef.current.material.opacity = 0.45 + Math.sin(t * 1.5) * 0.15;
    }
  });

  return (
    <group>
      {/* Inner solid shell — gives the wireframe something to sit on */}
      <mesh>
        <sphereGeometry args={[radius * 0.985, 48, 48]} />
        <meshStandardMaterial
          color="#0c0c1a"
          roughness={0.9}
          metalness={0.1}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Wireframe lat/long cage */}
      <mesh>
        <icosahedronGeometry args={[radius, 6]} />
        <meshBasicMaterial
          color={GOLD}
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Glowing surface dots */}
      <points ref={dotsRef} geometry={dotGeometry}>
        <pointsMaterial
          color={GOLD}
          size={0.028}
          sizeAttenuation
          transparent
          opacity={0.5}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[radius * 1.08, 32, 32]} />
        <meshBasicMaterial
          color={GOLD}
          transparent
          opacity={0.04}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
