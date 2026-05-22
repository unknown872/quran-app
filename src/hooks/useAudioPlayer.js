import { useState, useRef, useEffect } from "react";

export function useAudioPlayer(ayahs) {
  const audioRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    audioRef.current = new Audio();
    const audio = audioRef.current;

    const handleEnded = () => {
      setCurrentIndex((prev) => {
        if (prev < ayahs.length - 1) {
          return prev + 1; // verset suivant
        }
        setIsPlaying(false); // c'était le dernier
        return prev;
      });
    };

    const handleTimeUpdate = () => {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      audio.pause();
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [ayahs]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !ayahs[currentIndex]) return;

    audio.src = ayahs[currentIndex].audio;
    setProgress(0);

    if (isPlaying) {
      audio.play().catch(() => {});
    }
  }, [currentIndex, ayahs]);

  const play = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.src && ayahs[currentIndex]) {
      audio.src = ayahs[currentIndex].audio;
    }
    audio.play().catch(() => {});
    setIsPlaying(true);
  };

  const pause = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const toggle = () => {
    isPlaying ? pause() : play();
  };

  const next = () => {
    if (currentIndex < ayahs.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const previous = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToAyah = (index) => {
    if (index >= 0 && index < ayahs.length) {
      setCurrentIndex(index);
      setIsPlaying(true);
    }
  };

  return {
    currentIndex,
    isPlaying,
    progress,
    duration,
    play,
    pause,
    toggle,
    next,
    previous,
    goToAyah,
  };
}