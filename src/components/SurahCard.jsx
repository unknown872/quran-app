import FavoriteButton from "./FavoriteButton";
import { useAuth } from "../context/AuthContext";
// Une carte = une sourate dans la liste.
export default function SurahCard({ surah, onSelect }) {
  const lieu = surah.revelationType === "Meccan" ? "Mecquoise" : "Médinoise";

  // Permettre l'activation au clavier (Entrée ou Espace), comme un vrai bouton.
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(surah);
    }
  };

  const { isAuthenticated } = useAuth();

  return (
    <div
      onClick={() => onSelect(surah)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Ouvrir la sourate ${surah.englishName}`}
      className="group w-full text-left flex items-center gap-5
                 bg-parchment border border-line rounded-lg p-5
                 cursor-pointer
                 transition-all duration-300
                 hover:border-clay/40 hover:shadow-sm
                 focus:outline-none focus:border-clay/50 focus:ring-2 focus:ring-clay/10"
    >
      {/* Médaillon en arche — le motif mihrab */}
      <div className="relative flex-shrink-0 w-12 h-14 flex items-center justify-center">
        <svg
          viewBox="0 0 48 56"
          className="absolute inset-0 text-line
                     group-hover:text-clay/50 transition-colors duration-300"
        >
          <path
            d="M4 52 L4 24 Q4 4 24 4 Q44 4 44 24 L44 52 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <span className="relative font-display text-lg text-ink">
          {surah.number}
        </span>
      </div>

      {/* Bloc texte */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl text-ink truncate">
            {surah.englishName}
          </h3>
          <span className="font-arabic text-2xl text-ink flex-shrink-0">
            {surah.name}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-1 font-ui text-xs text-taupe">
          <span>{surah.englishNameTranslation}</span>
          <span className="text-line">•</span>
          <span>{surah.numberOfAyahs} versets</span>
          <span className="text-line">•</span>
          <span className="italic">{lieu}</span>
        </div>
      </div>

      {/* Bouton favori à droite — maintenant légalement un <button> */}
      {isAuthenticated && (
        <div className="flex-shrink-0">
          <FavoriteButton surahNumber={surah.number} />
        </div>
      )}
    </div>
  );
}