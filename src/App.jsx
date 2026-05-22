import { useState, useEffect } from "react";
import { FiUser, FiLogOut } from "react-icons/fi";
import { useAuth } from "./context/AuthContext";
import SurahList from "./components/SurahList";
import SurahDetail from "./components/SurahDetail";
import AuthForm from "./components/AuthForm";
import { FiInfo } from "react-icons/fi";
import AboutModal from "./components/AboutModal";

function App() {
  const { user, loading, logout, isAuthenticated } = useAuth();

  const [selectedSurah, setSelectedSurah] = useState(null);
  const [authMode, setAuthMode] = useState(null); 

  const [aboutOpen, setAboutOpen] = useState(false);

  // Première visite : ouvrir la modale automatiquement après un court délai.
  useEffect(() => {
    const seen = localStorage.getItem("aboutSeen");
    if (!seen) {
      const timer = setTimeout(() => setAboutOpen(true), 700);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleCloseAbout = () => {
    setAboutOpen(false);
    localStorage.setItem("aboutSeen", "true");
  };

  const handleSelectSurah = (surah) => {
    setSelectedSurah(surah);
    window.scrollTo(0, 0);
  };

  const handleBack = () => setSelectedSurah(null);

  // Pendant qu'on vérifie le token au démarrage : écran d'attente sobre.
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-ui text-sm text-taupe animate-pulse">Chargement…</p>
      </div>
    );
  }

  // Vue auth : on l'affiche par-dessus tout
  if (authMode) {
    return (
      <div className="min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-12 md:py-16">
          {/* Petit retour vers la liste */}
          <button
            onClick={() => setAuthMode(null)}
            className="font-ui cursor-pointer text-xs uppercase tracking-[0.2em] text-taupe
                       hover:text-clay transition-colors mb-10"
          >
            ← Retour
          </button>
          <AuthForm
            mode={authMode}
            onSuccess={() => setAuthMode(null)}
            onSwitchMode={() =>
              setAuthMode(authMode === "login" ? "register" : "login")
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-12 md:py-16">
        {selectedSurah ? (
          <SurahDetail surah={selectedSurah} onBack={handleBack} />
        ) : (
          <>
            <header className="mb-12 flex items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3 font-ui text-xs uppercase tracking-[0.2em] text-taupe">
                  <div className="h-px w-8 bg-clay" />
                  Al-Qur'ān al-Karīm
                </div>
                <h1 className="font-display text-5xl md:text-6xl font-light text-ink">
                  Le Noble Coran
                </h1>
              </div>

              {/* Zone connexion / utilisateur */}
              <div className="flex-shrink-0">
                {isAuthenticated ? (
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="font-ui text-xs text-taupe">Connecté</p>
                      <p className="font-display text-base text-ink truncate max-w-[180px]">
                        {user.name}
                      </p>
                    </div>
                    <button
                      onClick={logout}
                      aria-label="Se déconnecter"
                      className="p-2 cursor-pointer text-taupe hover:text-clay transition-colors"
                    >
                      <FiLogOut size={18} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setAuthMode("login")}
                    className="flex cursor-pointer items-center gap-2 px-4 py-2
                               border border-line rounded-full
                               font-ui text-sm text-ink
                               hover:border-clay/50 hover:text-clay
                               transition-colors"
                  >
                    <FiUser size={14} />
                    Connexion
                  </button>
                )}
              </div>
            </header>

            <SurahList onSelectSurah={handleSelectSurah} />
          </>
        )}
      </div>
      {/* Bouton flottant pour rouvrir la modale "À propos" */}
      <button
        onClick={() => setAboutOpen(true)}
        aria-label="À propos de cette application"
        title="À propos"
        className="fixed cursor-pointer bottom-4 right-4 z-40
                   flex items-center justify-center w-11 h-11
                   bg-parchment border border-line rounded-full
                   text-taupe hover:text-clay hover:border-clay/40
                   shadow-[0_4px_12px_rgba(46,42,36,0.08)]
                   transition-colors duration-300"
      >
        <FiInfo size={18} />
      </button>

      {/* La modale "À propos" */}
      <AboutModal isOpen={aboutOpen} onClose={handleCloseAbout} />
    </div>
  );
}

export default App;
