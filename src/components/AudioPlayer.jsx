import { FiPlay, FiPause, FiSkipBack, FiSkipForward } from "react-icons/fi";

export default function AudioPlayer({
  surahName,
  totalAyahs,
  currentIndex,
  isPlaying,
  progress,
  duration,
  onToggle,
  onNext,
  onPrevious,
}) {
  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Largeur de la barre de progression, en pourcentage.
  const progressPercent = duration ? (progress / duration) * 100 : 0;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50
                    w-[calc(100%-2rem)] max-w-2xl">
      <div className="bg-parchment border border-line rounded-2xl
                      shadow-[0_8px_30px_rgba(46,42,36,0.12)]
                      overflow-hidden">

        {/* Barre de progression — fine, en haut du lecteur */}
        <div className="h-1 bg-line">
          <div
            className="h-full bg-clay transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center gap-4 px-4 py-3">

          {/* Infos sur la sourate en cours */}
          <div className="flex-1 min-w-0">
            <p className="font-display text-base text-ink truncate">
              {surahName}
            </p>
            <p className="font-ui text-xs text-taupe">
              Verset {currentIndex + 1} / {totalAyahs}
              <span className="mx-1.5 text-line">•</span>
              {formatTime(progress)} / {formatTime(duration)}
            </p>
          </div>

          {/* Commandes de lecture */}
          <div className="flex items-center gap-1">
            {/* Précédent */}
            <button
              onClick={onPrevious}
              disabled={currentIndex === 0}
              aria-label="Verset précédent"
              className="p-2 text-ink cursor-pointer rounded-full
                         hover:text-clay transition-colors
                         disabled:opacity-30 disabled:hover:text-ink"
            >
              <FiSkipBack size={18} />
            </button>

            {/* Play / Pause — le bouton principal, en terracotta */}
            <button
              onClick={onToggle}
              aria-label={isPlaying ? "Pause" : "Lecture"}
              className="flex items-center cursor-pointer justify-center w-11 h-11
                         bg-clay text-parchment rounded-full
                         hover:bg-clay/90 transition-colors"
            >
              {isPlaying ? (
                <FiPause size={18} />
              ) : (
                <FiPlay size={18} className="ml-0.5" />
              )}
            </button>

            {/* Suivant */}
            <button
              onClick={onNext}
              disabled={currentIndex === totalAyahs - 1}
              aria-label="Verset suivant"
              className="p-2 text-ink rounded-full
                         hover:text-clay transition-colors cursor-pointer
                         disabled:opacity-30 disabled:hover:text-ink"
            >
              <FiSkipForward size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}