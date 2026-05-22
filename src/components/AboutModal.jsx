import { useEffect } from "react";
import { FiMail, FiPhone, FiExternalLink, FiX } from "react-icons/fi";

export default function AboutModal({ isOpen, onClose }) {
  // Fermer avec la touche Échap.
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Empêcher le scroll de la page derrière quand la modale est ouverte.
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4
                 bg-ink/30 backdrop-blur-sm
                 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
    >
      {/* Carte centrale — stopPropagation pour qu'un clic dessus ne ferme pas */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md
                   bg-parchment border border-line rounded-2xl
                   shadow-[0_20px_60px_rgba(46,42,36,0.2)]
                   p-8 md:p-10
                   animate-modal-in"
      >
        {/* Bouton fermer en haut à droite */}
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 p-2 rounded-full
                     text-taupe hover:text-clay hover:bg-clay/5
                     transition-colors"
        >
          <FiX size={18} />
        </button>

        {/* Arche mihrab centrée — la signature visuelle */}
        <div className="flex justify-center mb-6">
          <svg
            viewBox="0 0 48 56"
            width="40"
            height="48"
            className="text-clay"
          >
            <path
              d="M4 52 L4 24 Q4 4 24 4 Q44 4 44 24 L44 52 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* En-tête */}
        <div className="text-center mb-6">
          <p className="font-ui text-xs uppercase tracking-[0.25em] text-taupe mb-3">
            Bienvenue
          </p>
          <h2
            id="about-title"
            className="font-display text-3xl text-ink font-light leading-tight"
          >
            Je suis Youssou Traoré
          </h2>
          <p className="font-ui text-sm text-taupe mt-2 italic">
            Développeur full-stack
          </p>
        </div>

        {/* Séparateur ornemental */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="h-px w-12 bg-line" />
          <span className="text-clay text-lg">۞</span>
          <span className="h-px w-12 bg-line" />
        </div>

        {/* Petit mot */}
        <p className="font-display text-base text-ink/80 text-center leading-relaxed mb-8 italic">
          J'ai conçu et développé cette application.
          <br />
          N'hésitez pas à me contacter.
        </p>

        {/* Les trois moyens de contact */}
        <div className="space-y-2">
          <ContactLink
            href="mailto:youssoutraore22@yahoo.com"
            icon={<FiMail size={16} />}
            label="Email"
            value="youssoutraore22@yahoo.com"
          />
          <ContactLink
            href="tel:+221770957560"
            icon={<FiPhone size={16} />}
            label="Téléphone"
            value="+221 77 095 75 60"
          />
          <ContactLink
            href="https://youssou-tra-portfolio.vercel.app/"
            icon={<FiExternalLink size={16} />}
            label="Portfolio"
            value="youssou-tra-portfolio.vercel.app"
            external
          />
        </div>
      </div>
    </div>
  );
}

// ── Sous-composant : une ligne de contact ──
function ContactLink({ href, icon, label, value, external }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-4 p-3 rounded-lg
                 border border-line hover:border-clay/40
                 hover:bg-clay/5
                 transition-all duration-300"
    >
      <span
        className="flex items-center justify-center w-9 h-9 rounded-full
                   bg-sand text-taupe
                   group-hover:bg-clay group-hover:text-parchment
                   transition-colors duration-300"
      >
        {icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-ui text-[10px] uppercase tracking-[0.15em] text-taupe">
          {label}
        </span>
        <span className="block font-display text-base text-ink truncate">
          {value}
        </span>
      </span>
    </a>
  );
}