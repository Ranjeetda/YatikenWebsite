"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Instances, Instance } from "@react-three/drei";
import * as THREE from "three";

const GOLD = "#ffcd29";
const BLUE = "#9bd0f5";

/**
 * Glowing nodes orbiting the globe on a few tilted rings — evokes a network
 * of connected services. Instanced for cheap rendering.
 */
export default function TechNodes({ count = 16, radius = 1.4 }) {
  const groupRef = useRef();

  const nodes = useMemo(() => {
    const rings = [
      { r: radius * 1.55, tilt: 0.35, color: GOLD },
      { r: radius * 1.9, tilt: -0.5, color: BLUE },
      { r: radius * 2.2, tilt: 0.15, color: GOLD },
    ];
    const out = [];
    for (let i = 0; i < count; i++) {
      const ring = rings[i % rings.length];
      const angle = (i / count) * Math.PI * 2 + (i % 3);
      out.push({
        ring,
        angle,
        speed: 0.12 + (i % 4) * 0.04,
        scale: 0.04 + (i % 3) * 0.018,
      });
    }
    return out;
  }, [count, radius]);

  const refs = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    nodes.forEach((n, i) => {
      const inst = refs.current[i];
      if (!inst) return;
      const a = n.angle + t * n.speed;
      const x = Math.cos(a) * n.ring.r;
      const z = Math.sin(a) * n.ring.r;
      const y = Math.sin(a) * n.ring.r * n.ring.tilt;
      inst.position.set(x, y, z);
    });
  });

  return (
    <group ref={groupRef}>
      <Instances limit={count} range={count}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial toneMapped={false} />
        {nodes.map((n, i) => (
          <Instance
            key={i}
            ref={(el) => (refs.current[i] = el)}
            color={n.ring.color}
            scale={n.scale}
          />
        ))}
      </Instances>
    </group>
  );
}
