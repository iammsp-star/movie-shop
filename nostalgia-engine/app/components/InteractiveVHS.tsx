"use client";

import { useRef, useState } from "react";
import { Mesh } from "three";
import gsap from "gsap";
import { useThree } from "@react-three/fiber";

interface VHSProps {
  position: [number, number, number];
  movieData: { title: string; overview: string };
  onSelect: (data: any) => void;
}

export function InteractiveVHS({ position, movieData, onSelect }: VHSProps) {
  const meshRef = useRef<Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  const handleClick = () => {
    gsap.to(camera.position, {
      x: position[0],
      y: position[1] + 0.2,
      z: position[2] + 1.2,
      duration: 1.2,
      ease: "power2.inOut",
      onComplete: () => onSelect(movieData),
    });
  };

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={handleClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.08 : 1}
    >
      <boxGeometry args={[0.2, 0.35, 0.05]} />
      <meshStandardMaterial color={hovered ? "#00e5ff" : "#1a1a2e"} roughness={0.3} />
    </mesh>
  );
}
