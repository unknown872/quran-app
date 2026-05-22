import { useState, useEffect } from "react";
import { getAllSurahs } from "../services/quranApi";
import { useAuth } from "../context/AuthContext";
import SurahCard from "./SurahCard";
import SearchBar from "./SearchBar";

export default function SurahList({ onSelectSurah }) {
  const { user, isAuthenticated } = useAuth();

  const [surahs, setSurahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  // Filtre actif : "all" ou "favorites".
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    getAllSurahs()
      .then((data) => {
        setSurahs(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Si on se déconnecte alors qu'on était sur "favoris", on revient sur "toutes".
  useEffect(() => {
    if (!isAuthenticated && filter === "favorites") {
      setFilter("all");
    }
  }, [isAuthenticated, filter]);

  // ── Filtrage en deux temps ────────────────────────
  // 1. Filtre par onglet (toutes / favoris)
  const byFilter =
    filter === "favorites" && user
      ? surahs.filter((s) => user.favorites.includes(s.number))
      : surahs;

  // 2. Filtre par recherche, par-dessus
  const q = query.trim().toLowerCase();
  const filteredSurahs = q
    ? byFilter.filter(
        (surah) =>
          surah.englishName.toLowerCase().includes(q) ||
          surah.englishNameTranslation.toLowerCase().includes(q) ||
          surah.name.includes(query.trim()) ||
          String(surah.number).includes(q)
      )
    : byFilter;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <p className="font-ui text-sm text-taupe animate-pulse">
          Chargement des sourates…
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-2">
        <p className="font-display text-xl text-ink">
          Impossible de charger les sourates
        </p>
        <p className="font-ui text-sm text-taupe">{error}</p>
      </div>
    );
  }

  const favoritesCount = user?.favorites?.length ?? 0;

  return (
    <div>
      {/* Recherche */}
      <div className="mb-6 max-w-xl">
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {/* Onglets de filtre — visibles seulement si connecté */}
      {isAuthenticated && (
        <div className="flex items-center gap-1 mb-8 border-b border-line">
          <TabButton
            active={filter === "all"}
            onClick={() => setFilter("all")}
          >
            Toutes les sourates
          </TabButton>
          <TabButton
            active={filter === "favorites"}
            onClick={() => setFilter("favorites")}
          >
            Mes favoris
            {favoritesCount > 0 && (
              <span
                className={`
                  ml-2 inline-flex items-center justify-center
                  min-w-[20px] h-5 px-1.5 rounded-full
                  font-ui text-[10px]
                  ${
                    filter === "favorites"
                      ? "bg-clay text-parchment"
                      : "bg-line text-taupe"
                  }
                `}
              >
                {favoritesCount}
              </span>
            )}
          </TabButton>
        </div>
      )}

      {/* ── Cas particuliers d'affichage ── */}
      {filter === "favorites" && favoritesCount === 0 ? (
        <EmptyFavorites />
      ) : filteredSurahs.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-xl text-ink mb-1">
            Aucune sourate trouvée
          </p>
          <p className="font-ui text-sm text-taupe">
            Essayez un autre nom ou un numéro.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredSurahs.map((surah) => (
            <SurahCard
              key={surah.number}
              surah={surah}
              onSelect={onSelectSurah}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Sous-composant : un bouton d'onglet ──
function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`
        relative cursor-pointer px-4 py-3 font-ui text-sm
        transition-colors duration-300
        ${active ? "text-ink" : "text-taupe hover:text-ink"}
      `}
    >
      <span className="flex items-center">{children}</span>
      {/* Soulignement actif — en clay, sous l'onglet */}
      {active && (
        <span className="absolute left-0 right-0 -bottom-px h-[2px] bg-clay" />
      )}
    </button>
  );
}

// ── Sous-composant : message quand aucun favori ──
function EmptyFavorites() {
  return (
    <div className="py-20 text-center max-w-md mx-auto">
      {/* Une arche vide, comme un mihrab sans rien dedans */}
      <svg
        viewBox="0 0 48 56"
        className="mx-auto mb-6 text-line"
        width="48"
        height="56"
      >
        <path
          d="M4 52 L4 24 Q4 4 24 4 Q44 4 44 24 L44 52 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      <p className="font-display text-2xl text-ink mb-2">
        Aucun favori pour l'instant
      </p>
      <p className="font-ui text-sm text-taupe leading-relaxed">
        Marquez une sourate avec l'étoile, et elle apparaîtra ici
        pour la retrouver facilement.
      </p>
    </div>
  );
}