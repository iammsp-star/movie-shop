"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Instances, Instance } from "@react-three/drei";
import * as THREE from "three";
import { InteractiveVHS } from "./InteractiveVHS";

interface Movie {
  id: string;
  title: string;
  year: number;
  overview: string;
}

interface StoreEnvironmentProps {
  onSelectMovie: (movie: Movie) => void;
}

const movies: Movie[] = [
  { id: "1", title: "BLADE RUNNER", year: 1982, overview: "A blade runner must pursue and terminate four replicants who stole a ship in space." },
  { id: "2", title: "ALIEN", year: 1979, overview: "The crew of a commercial spacecraft encounter a deadly lifeform after investigating an unknown signal." },
  { id: "3", title: "THE TERMINATOR", year: 1984, overview: "A cyborg assassin is sent back in time to kill the mother of the future leader of the resistance." },
  { id: "4", title: "GHOSTBUSTERS", year: 1984, overview: "Three parapsychologists start a ghost-catching business in New York City." },
  { id: "5", title: "BACK TO THE FUTURE", year: 1985, overview: "A teenager is accidentally sent 30 years into the past in a time-traveling DeLorean." },
  { id: "6", title: "TOTAL RECALL", year: 1990, overview: "A construction worker discovers his memories are fake and travels to Mars to uncover his identity." },
  { id: "7", title: "ROBOCOP", year: 1987, overview: "A police officer is resurrected as a cyborg law enforcer in a dystopian Detroit." },
  { id: "8", title: "BEETLEJUICE", year: 1988, overview: "A recently deceased couple enlist the services of a bio-exorcist to rid their home of living intruders." },
  { id: "9", title: "DIE HARD", year: 1988, overview: "A New York police officer tries to save everyone in a Los Angeles skyscraper during a Christmas party heist." },
  { id: "10", title: "THE GOONIES", year: 1985, overview: "A group of kids find a treasure map and embark on an adventure to save their homes from foreclosure." },
];

export default function StoreEnvironment({ onSelectMovie }: StoreEnvironmentProps) {
  const floorRef = useRef<THREE.Mesh>(null);
  const shelfPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    for (let x = -6; x <= 6; x += 3) {
      for (let z = -8; z <= 2; z += 2) {
        positions.push([x, 0, z]);
      }
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (floorRef.current) {
      const mat = floorRef.current.material as THREE.MeshStandardMaterial;
      mat.color.setHSL((state.clock.elapsedTime * 0.02) % 1, 0.15, 0.08);
    }
  });

  return (
    <group>
      <mesh ref={floorRef} receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#2a0a0a" roughness={0.95} metalness={0.05} />
      </mesh>

      <mesh position={[-10.1, 2.5, 0]} receiveShadow>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color="#1a0f0f" roughness={0.9} metalness={0.1} />
      </mesh>

      <mesh position={[10.1, 2.5, 0]} receiveShadow rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color="#1a0f0f" roughness={0.9} metalness={0.1} />
      </mesh>

      <mesh position={[-10, 0, -9.9]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.15, 4]} />
        <meshBasicMaterial color="#00e5ff" />
      </mesh>

      <mesh position={[10, 0, -9.9]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[0.15, 4]} />
        <meshBasicMaterial color="#ff0055" />
      </mesh>

      <pointLight position={[0, 4, 0]} intensity={1.5} distance={15} color="#ff0055" castShadow />
      <pointLight position={[-5, 3, -5]} intensity={1.2} distance={10} color="#00e5ff" />
      <pointLight position={[5, 3, 5]} intensity={1.2} distance={10} color="#aa00ff" />
      <ambientLight intensity={0.4} />

      <Instances limit={shelfPositions.length} castShadow receiveShadow>
        <boxGeometry args={[2.4, 2.2, 0.6]} />
        <meshStandardMaterial color="#3e2723" roughness={0.8} metalness={0.1} />
        {shelfPositions.map((pos, i) => (
          <Instance key={i} position={[pos[0], pos[1] + 1.1, pos[2]]} />
        ))}
      </Instances>

      <group position={[0, 0.2, -4]}>
        <mesh receiveShadow>
          <boxGeometry args={[3, 2.5, 0.8]} />
          <meshStandardMaterial color="#4e342e" roughness={0.7} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.8, -0.2]}>
          <planeGeometry args={[2.6, 1.8]} />
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.1} />
        </mesh>
      </group>

      {movies.map((movie, index) => {
        const row = Math.floor(index / 5);
        const col = index % 5;
        const x = -6 + col * 3;
        const z = -6 - row * 2;
        return (
          <InteractiveVHS
            key={movie.id}
            position={[x, 1.1, z]}
            movieData={{ title: movie.title, overview: movie.overview }}
            onSelect={onSelectMovie}
          />
        );
      })}
    </group>
  );
}
