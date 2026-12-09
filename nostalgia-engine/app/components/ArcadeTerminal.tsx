"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";

interface ArcadeTerminalProps {
  position: [number, number, number];
  id: string;
}

export function ArcadeTerminal({ position, id }: ArcadeTerminalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textureRef = useRef<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 256;
    canvas.height = 256;

    textureRef.current = new THREE.CanvasTexture(canvas);
    textureRef.current.minFilter = THREE.LinearFilter;

    let x = 128;
    let y = 128;
    let dx = 2;
    let dy = 2;
    const paddleY = 200;
    let score = 0;

    const animate = () => {
      ctx.fillStyle = "#0a0a1a";
      ctx.fillRect(0, 0, 256, 256);

      ctx.strokeStyle = "#00f0ff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(128, 0);
      ctx.lineTo(128, 256);
      ctx.stroke();

      ctx.fillStyle = "#00f0ff";
      ctx.fillRect(20, paddleY, 10, 40);

      x += dx;
      y += dy;

      if (x < 0 || x > 256) dx = -dx;
      if (y < 0 || y > 256) dy = -dy;

      ctx.fillStyle = "#ff00aa";
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();

      if (Math.abs(x - 25) < 10 && Math.abs(y - paddleY) < 20) {
        dx = -dx;
        score++;
      }

      ctx.font = "16px monospace";
      ctx.fillStyle = "#fff";
      ctx.fillText(`SCORE: ${score}`, 10, 20);

      if (textureRef.current) {
        textureRef.current.needsUpdate = true;
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.5, 2.5, 1]} />
        <meshStandardMaterial color="#1a1a3e" roughness={0.3} metalness={0.8} />
      </mesh>

      <mesh position={[0, 0.3, 0.51]} castShadow>
        <planeGeometry args={[1.2, 0.8]} />
        {textureRef.current ? (
          <meshBasicMaterial map={textureRef.current} />
        ) : (
          <meshBasicMaterial color="#00f0ff" />
        )}
      </mesh>

      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[1.2, 0.1, 0.8]} />
        <meshStandardMaterial color="#111" roughness={0.5} />
      </mesh>

      <pointLight position={[0, 0.5, 1]} intensity={0.5} distance={3} color="#00f0ff" />
    </group>
  );
}
