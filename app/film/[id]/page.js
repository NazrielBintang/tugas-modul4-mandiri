// app/film/[id]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSemuaFilm } from "@/lib/filmStore";

export default async function DetailFilmPage({ params }) {
  const { id } = await params;
  const filmId = Number(id);

  if (!Number.isInteger(filmId) || filmId <= 0) {
    notFound();
  }

  const film = getSemuaFilm().find((item) => item.id === filmId);
  if (!film) {
    notFound();
  }

  return (
    <section className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <Link
        href="/film"
        className="inline-block text-xs font-semibold text-stone-700 underline"
      >
        ← Kembali ke Daftar Film
      </Link>
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase text-stone-500">
          {film.genre} • {film.tahun}
        </span>
        <h1 className="text-2xl font-bold text-stone-900">{film.judul}</h1>
        <p className="text-sm text-stone-700">
          Status: {film.sudahDitonton ? "Sudah Ditonton" : "Belum Ditonton"}
        </p>
      </div>
    </section>
  );
}
