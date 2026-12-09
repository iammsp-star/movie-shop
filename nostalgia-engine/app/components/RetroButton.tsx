"use client";

interface RetroButtonProps {
  position?: [number, number, number];
  label: string;
  onClick?: () => void;
}

export function RetroButton({ position = [0, 0, 0], label, onClick }: RetroButtonProps) {
  return (
    <group position={position} onClick={onClick}>
      <mesh>
        <boxGeometry args={[2, 0.4, 0.1]} />
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}
