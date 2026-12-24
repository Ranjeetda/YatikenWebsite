"use client";
import { useMemo } from "react";
import { QuadraticBezierLine } from "@react-three/drei";
import * as THREE from "three";

const GOLD = "#ffcd29";
const BLUE = "#9bd0f5";

function randomSurfacePoint(radius) {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
    radius * Math.cos(phi)
  );
}

/**
 * Great-circle-ish arcs that hop between points on the globe surface,
 * bowing outward at the midpoint — the "connections" of the network.
 */
export default function ConnectionArcs({ count = 7, radius = 1.4 }) {
  const arcs = useMemo(() => {
    const out = [];
    for (let i = 0; i < count; i++) {
      const start = randomSurfacePoint(radius);
      const end = randomSurfacePoint(radius);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(radius * (1.35 + Math.random() * 0.4));
      out.push({
        start: start.toArray(),
        end: end.toArray(),
        mid: mid.toArray(),
        color: i % 3 === 0 ? BLUE : GOLD,
      });
    }
    return out;
  }, [count, radius]);

  return (
    <group>
      {arcs.map((a, i) => (
        <QuadraticBezierLine
          key={i}
          start={a.start}
          end={a.end}
          mid={a.mid}
          color={a.color}
          lineWidth={1}
          transparent
          opacity={0.4}
          dashed
          dashScale={4}
          dashSize={0.4}
          gapSize={0.2}
          toneMapped={false}
        />
      ))}
    </group>
  );
}
