"use client";

import { useEffect, useRef, useState } from "react";

export function useSoundboardPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentSrc, setCurrentSrc] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const a = new Audio();
    a.preload = "auto";
    audioRef.current = a;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    a.addEventListener("ended", onEnded);

    return () => {
      a.pause();
      a.src = "";
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("ended", onEnded);
    };
  }, []);

  const play = async (src: string) => {
    const a = audioRef.current;
    if (!a) return;

    if (a.src.endsWith(src)) {
      a.currentTime = 0;
      await a.play();
      setCurrentSrc(src);
      return;
    }

    a.pause();
    a.currentTime = 0;
    a.src = src;
    setCurrentSrc(src);

    try {
      await a.play();
    } catch {}
  };

  const stop = () => {
    const a = audioRef.current;
    if (!a) return;
    a.pause();
    a.currentTime = 0;
    setIsPlaying(false);
  };

  return { play, stop, currentSrc, isPlaying };
}
