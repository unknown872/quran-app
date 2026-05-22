import { useState } from "react";
import { FiStar } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { addFavorite, removeFavorite } from "../services/authApi";

export default function FavoriteButton({ surahNumber, onRequireAuth }) {
  const { user, isAuthenticated, updateFavorites } = useAuth();
  const [loading, setLoading] = useState(false);

  const isFavorite = user?.favorites?.includes(surahNumber) ?? false;

  const handleClick = async (e) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      onRequireAuth?.();
      return;
    }

    setLoading(true);
    try {
      const data = isFavorite
        ? await removeFavorite(surahNumber)
        : await addFavorite(surahNumber);
      updateFavorites(data.favorites);
    } catch (err) {
      console.error("Erreur favori :", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
      aria-busy={loading}
      title={
        !isAuthenticated
          ? "Connectez-vous pour mettre en favori"
          : isFavorite
          ? "Retirer des favoris"
          : "Ajouter aux favoris"
      }
      className={`
        relative flex cursor-pointer items-center justify-center w-9 h-9 rounded-full
        transition-all duration-300
        disabled:cursor-wait
        ${
          isFavorite
            ? "text-clay hover:bg-clay/10"
            : "text-taupe hover:text-clay hover:bg-clay/5"
        }
        ${loading ? "bg-clay/5" : ""}
      `}
    >
      {loading ? (
        // ── État de chargement : l'étoile qui se remplit ──
        <span className="relative inline-flex items-center justify-center">
          {/* Étoile de fond, en clay très pâle */}
          <FaStar size={16} className="text-clay/20" />
          {/* Étoile pleine, masquée puis révélée par l'animation */}
          <FaStar
            size={16}
            className="absolute inset-0 text-clay animate-fav-fill"
          />
          {/* Halo qui respire autour, très discret */}
          <span className="absolute inset-0 -m-1 rounded-full bg-clay/10 animate-fav-pulse" />
        </span>
      ) : isFavorite ? (
        <FaStar size={16} />
      ) : (
        <FiStar size={16} />
      )}
    </button>
  );
}