import { createContext, useContext, useState, useEffect } from "react";
import {
  loginUser,
  registerUser,
  getFavorites,
} from "../services/authApi";

// On crée la "boîte" du contexte.
const AuthContext = createContext(null);

// Le composant qui enveloppe l'app et fournit le contexte.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ── Au démarrage : un token traîne-t-il dans le localStorage ? ──
  // Si oui, on tente de récupérer les favoris pour valider qu'il
  // est encore bon, et on reconstruit la session.
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (token && savedUser) {
      // On restaure d'abord l'utilisateur depuis le localStorage,
      // puis on essaie de rafraîchir ses favoris.
      const parsedUser = JSON.parse(savedUser);
      getFavorites()
        .then((data) => {
          setUser({ ...parsedUser, favorites: data.favorites });
        })
        .catch(() => {
          // Token expiré ou invalide : on nettoie.
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // ── Connexion ──
  const login = async (email, password) => {
    const data = await loginUser(email, password);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  // ── Inscription ──
  const register = async (name, email, password) => {
    const data = await registerUser(name, email, password);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  // ── Déconnexion ──
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // ── Mettre à jour les favoris (après un ajout/retrait) ──
  const updateFavorites = (favorites) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, favorites };
      localStorage.setItem("user", JSON.stringify(updated));
      return updated;
    });
  };

  // Tout ce que les composants pourront utiliser.
  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateFavorites,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook personnalisé : raccourci pour utiliser le contexte ──
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider");
  }
  return context;
}