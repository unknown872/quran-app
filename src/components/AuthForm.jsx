import { useState, useEffect } from "react";
import { FiMail, FiLock, FiAlertCircle, FiUser } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

// Un seul formulaire pour les deux modes : login & register.
export default function AuthForm({ mode, onSuccess, onSwitchMode }) {
  const { login, register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";

  // Quand on bascule entre login/register, on remet à zéro
  // les champs sensibles et toute erreur précédente.
  useEffect(() => {
    setPassword("");
    setConfirmPassword("");
    setError(null);
  }, [mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // En mode inscription : vérifier que les deux mots de passe correspondent.
    if (!isLogin && password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return; // on stoppe ici, pas d'appel API
    }

    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
      onSuccess?.();
    } catch (err) {
      // Le message vient directement du back-end (étape 6a).
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      {/* En-tête */}
      <div className="text-center mb-10">
        <p className="font-ui text-xs uppercase tracking-[0.25em] text-taupe mb-3">
          {isLogin ? "Connexion" : "Créer un compte"}
        </p>
        <h1 className="font-display text-4xl text-ink font-light">
          {isLogin ? "Bon retour" : "Bienvenue"}
        </h1>
        <p className="font-ui text-sm text-taupe mt-3 leading-relaxed">
          {isLogin
            ? "Accédez à vos sourates favorites"
            : "Gardez vos sourates favorites à portée"}
        </p>
      </div>

      {/* Séparateur ornemental — comme dans SurahDetail */}
      <div className="flex items-center justify-center gap-3 mb-10">
        <span className="h-px w-12 bg-line" />
        <span className="text-clay text-lg">۞</span>
        <span className="h-px w-12 bg-line" />
      </div>

      {/* Le formulaire */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {!isLogin && (
          <div>
            <label
              htmlFor="name"
              className="block font-ui text-xs uppercase tracking-[0.15em] text-taupe mb-2"
            >
              Nom au complet
            </label>
            <div className="relative">
              <FiUser
                className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe"
                size={16}
              />
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full font-ui text-sm text-ink
                         bg-parchment border border-line rounded-lg
                         pl-11 pr-4 py-3
                         focus:outline-none focus:border-clay/50
                         transition-colors"
                placeholder="John Doe"
              />
            </div>
          </div>
        )}

        {/* Champ email */}
        <div>
          <label
            htmlFor="email"
            className="block font-ui text-xs uppercase tracking-[0.15em] text-taupe mb-2"
          >
            Email
          </label>
          <div className="relative">
            <FiMail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe"
              size={16}
            />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full font-ui text-sm text-ink
                         bg-parchment border border-line rounded-lg
                         pl-11 pr-4 py-3
                         focus:outline-none focus:border-clay/50
                         transition-colors"
              placeholder="vous@exemple.com"
            />
          </div>
        </div>

        {/* Champ mot de passe */}
        <div>
          <label
            htmlFor="password"
            className="block font-ui text-xs uppercase tracking-[0.15em] text-taupe mb-2"
          >
            Mot de passe
          </label>
          <div className="relative">
            <FiLock
              className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe"
              size={16}
            />
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full font-ui text-sm text-ink
                         bg-parchment border border-line rounded-lg
                         pl-11 pr-4 py-3
                         focus:outline-none focus:border-clay/50
                         transition-colors"
              placeholder="••••••••"
            />
          </div>
          {!isLogin && (
            <p className="font-ui text-xs text-taupe mt-2 italic">
              Au moins 6 caractères
            </p>
          )}
        </div>

        {/* Champ confirmation — uniquement en inscription */}
        {!isLogin && (
          <div>
            <label
              htmlFor="confirmPassword"
              className="block font-ui text-xs uppercase tracking-[0.15em] text-taupe mb-2"
            >
              Confirmer le mot de passe
            </label>
            <div className="relative">
              <FiLock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe"
                size={16}
              />
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                className="w-full font-ui text-sm text-ink
                           bg-parchment border border-line rounded-lg
                           pl-11 pr-4 py-3
                           focus:outline-none focus:border-clay/50
                           transition-colors"
                placeholder="••••••••"
              />
            </div>
            {/* Indice visuel quand les deux champs ne correspondent pas */}
            {confirmPassword && password !== confirmPassword && (
              <p className="font-ui text-xs text-clay mt-2 italic">
                Les mots de passe ne correspondent pas
              </p>
            )}
          </div>
        )}

        {/* Message d'erreur */}
        {error && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-clay/5 border border-clay/20">
            <FiAlertCircle
              className="text-clay flex-shrink-0 mt-0.5"
              size={16}
            />
            <p className="font-ui text-sm text-ink">{error}</p>
          </div>
        )}

        {/* Bouton principal */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 cursor-pointer bg-clay text-parchment
                     font-display text-base rounded-lg
                     hover:bg-clay/90 transition-colors
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading
            ? isLogin
              ? "Connexion…"
              : "Création…"
            : isLogin
              ? "Se connecter"
              : "Créer mon compte"}
        </button>
      </form>

      {/* Lien pour basculer entre les deux modes */}
      <div className="mt-8 text-center">
        <span className="font-ui text-sm text-taupe">{isLogin ? "Pas encore de compte ? " : "Déjà un compte ? "}</span>
        <button
          onClick={onSwitchMode}
          className="font-ui cursor-pointer text-sm text-taupe hover:text-clay transition-colors"
        >
          {isLogin ? (
            <>
              <span className="underline">Inscrivez-vous</span>
            </>
          ) : (
            <>
              <span className="underline">Connectez-vous</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
