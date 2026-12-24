"use client";
import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import Globe from "./Globe";
import TechNodes from "./TechNodes";
import ConnectionArcs from "./ConnectionArcs";

const RADIUS = 1.4;

/** Slow auto-rotation + subtle parallax toward the pointer. */
function Rig({ children }) {
  const group = useRef();
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    // ease group tilt toward pointer for a parallax feel
    const targetX = pointer.y * 0.25;
    const targetZ = pointer.x * 0.15;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      targetX,
      0.05
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      targetZ,
      0.05
    );
  });

  return <group ref={group}>{children}</group>;
}

export default function GlobeScene() {
  return (
    <Canvas
      frameloop="always"
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={1.2} color="#ffcd29" />
      <pointLight position={[-5, -2, -3]} intensity={0.6} color="#9bd0f5" />
      <Rig>
        <Globe radius={RADIUS} />
        <TechNodes count={16} radius={RADIUS} />
        <ConnectionArcs count={7} radius={RADIUS} />
      </Rig>
    </Canvas>
  );
}
