"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface MediaItem {
  id: string;
  title: string;
  year: number;
  genre: string;
  rating: number;
  description: string;
  posterUrl: string;
  trailerUrl?: string;
}

interface NostalgiaState {
  selectedMedia: MediaItem | null;
  isModalOpen: boolean;
  cameraTarget: { x: number; y: number; z: number } | null;
  activeTerminal: string | null;
}

interface NostalgiaActions {
  selectMedia: (media: MediaItem) => void;
  closeModal: () => void;
  setCameraTarget: (target: { x: number; y: number; z: number } | null) => void;
  setActiveTerminal: (id: string | null) => void;
}

interface NostalgiaContextValue extends NostalgiaState, NostalgiaActions {}

const NostalgiaContext = createContext<NostalgiaContextValue | null>(null);

export function NostalgiaProvider({ children }: { children: ReactNode }) {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cameraTarget, setCameraTarget] = useState<{ x: number; y: number; z: number } | null>(null);
  const [activeTerminal, setActiveTerminal] = useState<string | null>(null);

  const selectMedia = useCallback((media: MediaItem) => {
    setSelectedMedia(media);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedMedia(null);
  }, []);

  return (
    <NostalgiaContext.Provider
      value={{
        selectedMedia,
        isModalOpen,
        cameraTarget,
        activeTerminal,
        selectMedia,
        closeModal,
        setCameraTarget,
        setActiveTerminal,
      }}
    >
      {children}
    </NostalgiaContext.Provider>
  );
}

export function useNostalgia() {
  const context = useContext(NostalgiaContext);
  if (!context) {
    throw new Error("useNostalgia must be used within a NostalgiaProvider");
  }
  return context;
}
