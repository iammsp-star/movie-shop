"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, PointerLockControls, OrbitControls } from "@react-three/drei";
import { Suspense, useState } from "react";
import StoreEnvironment from "./StoreEnvironment";

export default function CanvasContainer() {
  const [selectedMovie, setSelectedMovie] = useState<any>(null);

  return (
    <div className="w-screen h-screen bg-black relative">
      <Canvas camera={{ position: [0, 1.6, 5], fov: 60 }} shadows>
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 4, 0]} intensity={1.5} color="#ff0055" castShadow />
        <pointLight position={[-5, 3, -2]} intensity={1.2} color="#00e5ff" />

        <Suspense fallback={null}>
          <StoreEnvironment onSelectMovie={(movie) => setSelectedMovie(movie)} />
          <Environment preset="night" />
        </Suspense>

        <OrbitControls makeDefault enableZoom={true} maxPolarAngle={Math.PI / 2} />
      </Canvas>

      {selectedMovie && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-900 border-2 border-cyan-500 rounded-xl p-6 max-w-lg text-white shadow-[0_0_30px_rgba(0,229,255,0.4)]">
            <h2 className="text-2xl font-bold text-cyan-400 font-mono mb-2">{selectedMovie.title}</h2>
            <p className="text-sm text-zinc-300 mb-4">{selectedMovie.overview}</p>
            <button
              onClick={() => setSelectedMovie(null)}
              className="px-4 py-2 bg-pink-600 hover:bg-pink-500 font-mono text-sm rounded transition-all"
            >
              Close Tape Box
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
