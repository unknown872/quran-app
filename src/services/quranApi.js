const BASE_URL = "https://api.alquran.cloud/v1";

const EDITION_ARABIC = "ar.alafasy";
const EDITION_FRENCH = "fr.hamidullah";

async function request(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`Erreur réseau : ${response.status}`);
  }

  const json = await response.json();

  if (json.code !== 200) {
    throw new Error(`Erreur API : ${json.status}`);
  }

  return json.data;
}

export function getAllSurahs() {
  return request("/surah");
}

export function getSurahArabic(number) {
  return request(`/surah/${number}/${EDITION_ARABIC}`);
}

export function getSurahFrench(number) {
  return request(`/surah/${number}/${EDITION_FRENCH}`);
}

export async function getSurahFull(number) {
  const [arabic, french] = await Promise.all([
    getSurahArabic(number),
    getSurahFrench(number),
  ]);

  return { arabic, french };
}