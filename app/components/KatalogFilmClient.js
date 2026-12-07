// app/components/KatalogFilmClient.js
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const GENRE_LIST = ["Semua", "Sci-Fi", "Drama", "Animasi", "Thriller"];

export default function KatalogFilmClient() {
  const [daftarFilm, setDaftarFilm] = useState([]);
  const [cari, setCari] = useState("");
  const [filterGenre, setFilterGenre] = useState("Semua");
  const [judul, setJudul] = useState("");
  const [genre, setGenre] = useState("Sci-Fi");
  const [tahun, setTahun] = useState("");
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState("");

  async function muatFilm(kata = cari, g = filterGenre) {
    setLoading(true);
    setPesanError("");
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set("cari", kata.trim());
      if (g !== "Semua") params.set("genre", g);

      const query = params.toString();
      const res = await fetch(query ? `/api/film?${query}` : "/api/film");
      if (!res.ok) throw new Error("Gagal memuat daftar film.");
      const json = await res.json();
      setDaftarFilm(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    muatFilm("", "Semua");
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError("");

    const res = await fetch("/api/film", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        judul,
        genre,
        tahun: Number(tahun),
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal menambahkan film.");
      return;
    }

    setJudul("");
    setTahun("");
    muatFilm(cari, filterGenre);
  }

  async function handleToggleTonton(film) {
    await fetch(`/api/film/${film.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sudahDitonton: !film.sudahDitonton }),
    });
    muatFilm(cari, filterGenre);
  }

  async function handleHapus(id) {
    await fetch(`/api/film/${id}`, { method: "DELETE" });
    muatFilm(cari, filterGenre);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Watchlist & Katalog Film
          </h1>
          <p className="text-sm text-stone-600">
            Kelola daftar film melalui Route Handler /api/film dan
            /api/film/[id].
          </p>
        </div>
        <Link
          href="/rekomendasi"
          className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
        >
          Eksplor API Publik →
        </Link>
      </div>

      <form
        onSubmit={handleTambah}
        className="grid gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm md:grid-cols-4"
      >
        <input
          type="text"
          placeholder="Judul film (mis. Interstellar)"
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
        />
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
        >
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Drama">Drama</option>
          <option value="Animasi">Animasi</option>
          <option value="Thriller">Thriller</option>
        </select>
        <input
          type="number"
          placeholder="Tahun rilis (mis. 2014)"
          value={tahun}
          onChange={(e) => setTahun(e.target.value)}
          className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800"
        >
          + Tambah Film
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari judul film..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => muatFilm(cari, filterGenre)}
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {GENRE_LIST.map((g) => (
            <button
              type="button"
              key={g}
              onClick={() => {
                setFilterGenre(g);
                muatFilm(cari, g);
              }}
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                filterGenre === g
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-300 bg-white text-stone-700"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {pesanError}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-stone-500">Memuat daftar film...</p>
      ) : daftarFilm.length === 0 ? (
        <p className="text-sm text-stone-500">Belum ada film yang sesuai.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarFilm.map((film) => (
            <article
              key={film.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="uppercase text-stone-500">{film.genre}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 ${
                      film.sudahDitonton
                        ? "bg-green-100 text-green-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {film.sudahDitonton ? "Sudah Ditonton" : "Belum Ditonton"}
                  </span>
                </div>
                <h2 className="mt-1 text-base font-bold text-stone-900">
                  {film.judul}
                </h2>
                <p className="text-xs text-stone-600">
                  Tahun Rilis: {film.tahun}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-stone-100 pt-3">
                <Link
                  href={`/film/${film.id}`}
                  className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  Detail
                </Link>
                <button
                  type="button"
                  onClick={() => handleToggleTonton(film)}
                  className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  Ubah Status (PATCH)
                </button>
                <button
                  type="button"
                  onClick={() => handleHapus(film.id)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
