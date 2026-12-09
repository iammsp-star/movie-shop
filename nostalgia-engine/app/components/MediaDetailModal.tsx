"use client";

import { useState } from "react";
import { X, Star, Play, Plus, Share2 } from "lucide-react";
import { useNostalgia } from "./useNostalgiaStore";

export function MediaDetailModal() {
  const { selectedMedia, isModalOpen, closeModal } = useNostalgia();
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isModalOpen || !selectedMedia) return null;

  return (
    <div className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal} />

      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-black/60 shadow-2xl shadow-cyan-500/20 backdrop-blur-xl">
        <button
          onClick={closeModal}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white/70 transition hover:bg-white/20 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="relative aspect-video w-full bg-black">
          {isPlaying && selectedMedia.trailerUrl ? (
            <iframe
              src={selectedMedia.trailerUrl}
              className="h-full w-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <button
                onClick={() => setIsPlaying(true)}
                className="flex items-center gap-3 rounded-full bg-cyan-500/20 px-6 py-3 text-cyan-400 transition hover:bg-cyan-500/30"
              >
                <Play size={24} fill="currentColor" />
                <span className="font-mono text-sm tracking-wider">PLAY TRAILER</span>
              </button>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white">{selectedMedia.title}</h2>
              <p className="mt-1 font-mono text-sm text-white/50">
                {selectedMedia.year} &middot; {selectedMedia.genre}
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-yellow-500/20 px-3 py-1">
              <Star size={16} className="text-yellow-400" fill="currentColor" />
              <span className="font-mono text-sm text-yellow-400">{selectedMedia.rating}</span>
            </div>
          </div>

          <p className="mb-6 leading-relaxed text-white/70">{selectedMedia.description}</p>

          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 font-mono text-sm font-bold text-black transition hover:bg-cyan-400">
              <Play size={16} />
              RENT NOW
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-sm text-white transition hover:bg-white/10">
              <Plus size={16} />
              COLLECTION
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-sm text-white transition hover:bg-white/10">
              <Share2 size={16} />
              SHARE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
