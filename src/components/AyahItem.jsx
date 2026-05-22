import { forwardRef } from "react";

// forwardRef permet au parent de passer une ref qui pointera
// vers le <div> racine de ce composant.
const AyahItem = forwardRef(function AyahItem(
  { numberInSurah, arabicText, frenchText, isActive, onPlay },
  ref
) {
  return (
    <div
      ref={ref}
      onClick={onPlay}
      className={`
        py-8 border-b border-line last:border-b-0
        cursor-pointer transition-colors duration-300
        scroll-mt-24
        ${
          isActive
            ? "bg-clay/5 -mx-4 px-4 rounded-lg border-transparent"
            : "hover:bg-sand/60"
        }
      `}
    >
      {/* Ligne du haut : numéro + texte arabe */}
      <div className="flex items-start gap-4 mb-4">
        <span
          className={`
            flex-shrink-0 flex items-center justify-center
            w-8 h-8 rounded-full border
            font-ui text-xs transition-colors duration-300
            ${
              isActive
                ? "bg-clay border-clay text-parchment"
                : "bg-sand border-line text-taupe"
            }
          `}
        >
          {numberInSurah}
        </span>
        <p
          className={`
            flex-1 text-right font-arabic text-3xl leading-[2.2]
            transition-colors duration-300
            ${isActive ? "text-clay" : "text-ink"}
          `}
        >
          {arabicText}
        </p>
      </div>

      {/* Traduction française */}
      <p
        className={`
          font-display text-lg leading-relaxed italic pl-12
          transition-colors duration-300
          ${isActive ? "text-ink" : "text-taupe"}
        `}
      >
        {frenchText}
      </p>
    </div>
  );
});

export default AyahItem;