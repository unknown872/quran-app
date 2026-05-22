import { FiSearch } from "react-icons/fi";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      {/* L'icône, posée par-dessus le champ, à gauche */}
      <FiSearch
        className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe"
        size={16}
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Rechercher une sourate…"
        className="w-full font-ui text-sm text-ink
                   bg-parchment border border-line rounded-full
                   pl-11 pr-5 py-3
                   placeholder:text-taupe
                   focus:outline-none focus:border-clay/50
                   transition-colors duration-300"
      />

      {/* Le bouton pour effacer — n'apparaît que si on a tapé quelque chose */}
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-4 top-1/2 -translate-y-1/2
                     text-taupe hover:text-clay transition-colors"
          aria-label="Effacer la recherche"
        >
          ✕
        </button>
      )}
    </div>
  );
}