// app/rekomendasi/page.js
import Link from "next/link";

export default async function HalamanRekomendasiFilm() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data katalog dari API publik TVMaze.");
  }

  const semuaData = await res.json();
  const daftarTayangan = Array.isArray(semuaData) ? semuaData.slice(0, 8) : [];

  return (
    <section className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Katalog Publik Film & Serial (API Publik)
          </h1>
          <p className="text-sm text-stone-600">
            Diambil langsung di Server Component menggunakan async/await dari
            api.tvmaze.com.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
        >
          ← Kembali ke Watchlist Lokal
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarTayangan.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
                <span>{item.genres?.join(", ") || "Umum"}</span>
                <span>Rating: {item.rating?.average ?? "-"}</span>
              </div>
              <h2 className="mt-1 text-base font-bold text-stone-900">
                {item.name}
              </h2>
              <p className="mt-1 text-xs text-stone-600">
                Tahun Tayang:{" "}
                {item.premiered ? item.premiered.slice(0, 4) : "-"}
              </p>
            </div>

            <div className="border-t border-stone-100 pt-3">
              <Link
                href={`/rekomendasi/${item.id}`}
                className="inline-block rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800"
              >
                Lihat Detail Publik →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
