import { useState, useEffect, useRef } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { getSurahFull } from "../services/quranApi";
import AyahItem from "./AyahItem";
import { useAudioPlayer } from "../hooks/useAudioPlayer";
import AudioPlayer from "./AudioPlayer";
import FavoriteButton from "./FavoriteButton";
import { useAuth } from "../context/AuthContext";

export default function SurahDetail({ surah, onBack }) {
  const [arabic, setArabic] = useState(null);
  const [french, setFrench] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const player = useAudioPlayer(arabic ? arabic.ayahs : []);
  const { user, isAuthenticated } = useAuth();

  const ayahRefs = useRef({});

  // Quand le verset en cours change, on le fait glisser au centre de l'écran.
  useEffect(() => {
    const el = ayahRefs.current[player.currentIndex];
    if (el && player.isPlaying) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [player.currentIndex, player.isPlaying]);

  // À chaque fois que la sourate change, on recharge ses versets.
  useEffect(() => {
    setLoading(true);
    setError(null);

    getSurahFull(surah.number)
      .then((data) => {
        setArabic(data.arabic);
        setFrench(data.french);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [surah.number]); // dépendance : on relance si le numéro change

  return (
    <div>
      {/* Bouton retour */}
      <button
        onClick={onBack}
        className="group cursor-pointer flex items-center gap-2 mb-10
                   font-ui text-xs uppercase tracking-[0.2em] text-taupe
                   hover:text-clay transition-colors duration-300"
      >
        <FiArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform duration-300"
        />
        Toutes les sourates
      </button>

      {/* En-tête de la sourate */}
      <div className="relative text-center mb-4">
        {/* Bouton favori — en haut à droite du bloc */}
        {isAuthenticated && (
          <div className="absolute top-0 right-0">
            <FavoriteButton surahNumber={surah.number} />
          </div>
        )}

        <p className="font-ui text-xs uppercase tracking-[0.25em] text-taupe mb-3">
          Sourate {surah.number}
        </p>
        <h1 className="font-display text-5xl md:text-6xl font-light text-ink mb-2">
          {surah.englishName}
        </h1>
        <p className="font-arabic text-4xl text-ink mb-4">{surah.name}</p>
        <p className="font-ui text-sm text-taupe">
          {surah.englishNameTranslation} — {surah.numberOfAyahs} versets
        </p>
      </div>

      {/* Séparateur ornemental */}
      <div className="flex items-center justify-center gap-3 my-10">
        <span className="h-px w-16 bg-line" />
        <span className="text-clay text-lg">۞</span>
        <span className="h-px w-16 bg-line" />
      </div>

      {/* ── Chargement ── */}
      {loading && (
        <p className="text-center font-ui text-sm text-taupe animate-pulse py-20">
          Chargement des versets…
        </p>
      )}

      {/* ── Erreur ── */}
      {error && (
        <div className="text-center py-20">
          <p className="font-display text-xl text-ink mb-1">
            Impossible de charger les versets
          </p>
          <p className="font-ui text-sm text-taupe">{error}</p>
        </div>
      )}

      {/* ── Succès : la liste des versets ── */}
      {!loading && !error && arabic && french && (
        <div>
          {arabic.ayahs.map((ayah, index) => (
            <AyahItem
              key={ayah.number}
              ref={(el) => (ayahRefs.current[index] = el)}
              numberInSurah={ayah.numberInSurah}
              arabicText={ayah.text}
              frenchText={french.ayahs[index].text}
              isActive={index === player.currentIndex}
              onPlay={() => player.goToAyah(index)}
            />
          ))}
        </div>
      )}

      {/* Le lecteur flottant — visible une fois les versets chargés */}
      {!loading && !error && arabic && (
        <AudioPlayer
          surahName={surah.englishName}
          totalAyahs={arabic.ayahs.length}
          currentIndex={player.currentIndex}
          isPlaying={player.isPlaying}
          progress={player.progress}
          duration={player.duration}
          onToggle={player.toggle}
          onNext={player.next}
          onPrevious={player.previous}
        />
      )}

    </div>
  );
}