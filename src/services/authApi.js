// ── Service API de notre back-end (auth + favoris) ──────────
// Tous les appels à notre serveur Express passent par ici.

const API_URL = import.meta.env.VITE_API_URL;

// Helper : lit le token rangé dans le localStorage.
function getToken() {
  return localStorage.getItem("token");
}

// Helper central : fait le fetch, gère le JSON et les erreurs.
async function request(endpoint, options = {}) {
  const token = getToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      // Si on a un token, on l'ajoute à chaque requête.
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json();

  // Si le serveur renvoie un statut d'erreur (4xx, 5xx),
  // on lève une erreur avec le message du back.
  if (!response.ok) {
    throw new Error(data.message || "Une erreur est survenue");
  }

  return data;
}

// ── Authentification ───────────────────────────────
export function registerUser(name, email, password) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({name, email, password }),
  });
}

export function loginUser(email, password) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

// ── Favoris ────────────────────────────────────────
export function getFavorites() {
  return request("/favorites");
}

export function addFavorite(surahNumber) {
  return request(`/favorites/${surahNumber}`, { method: "POST" });
}

export function removeFavorite(surahNumber) {
  return request(`/favorites/${surahNumber}`, { method: "DELETE" });
}