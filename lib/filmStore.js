// lib/filmStore.js
const DATA_AWAL_FILM = [
  {
    id: 1,
    judul: "Dune: Part Two",
    genre: "Sci-Fi",
    tahun: 2024,
    sudahDitonton: true,
  },
  {
    id: 2,
    judul: "Past Lives",
    genre: "Drama",
    tahun: 2023,
    sudahDitonton: false,
  },
  {
    id: 3,
    judul: "Spider-Man: Across the Spider-Verse",
    genre: "Animasi",
    tahun: 2023,
    sudahDitonton: true,
  },
];

const globalForFilm = globalThis;

if (!globalForFilm.__filmStore) {
  globalForFilm.__filmStore = [...DATA_AWAL_FILM];
}

export function getSemuaFilm() {
  return globalForFilm.__filmStore;
}

export function setSemuaFilm(dataBaru) {
  globalForFilm.__filmStore = dataBaru;
}
