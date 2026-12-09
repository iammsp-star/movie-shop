"use client";

import { useMemo } from "react";
import { useProgress } from "@react-three/drei";
import { RetroButton } from "./RetroButton";

export function RetroLoader() {
  const { progress } = useProgress();

  return (
    <group>
      <color attach="background" args={["#050510"]} />
      <mesh position={[0, 0, -5]}>
        <planeGeometry args={[10, 2]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.1} />
      </mesh>

      <RetroButton position={[0, -1, 0]} label={`LOADING ${Math.round(progress)}%`} />
    </group>
  );
}
