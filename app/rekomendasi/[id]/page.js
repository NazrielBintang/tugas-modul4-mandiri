// app/rekomendasi/[id]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function DetailRekomendasiPage({ params }) {
  const { id } = await params;
  const itemId = Number(id);

  if (!Number.isInteger(itemId) || itemId <= 0) {
    notFound();
  }

  const res = await fetch(`https://api.tvmaze.com/shows/${itemId}`, {
    next: { revalidate: 60 },
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Gagal memuat detail tayangan dari API publik.");
  }

  const detail = await res.json();
  if (!detail || !detail.id) {
    notFound();
  }

  const ringkasanBersih = (detail.summary || "").replace(/<[^>]+>/g, "");

  return (
    <section className="mx-auto max-w-3xl space-y-5 p-6">
      <Link
        href="/rekomendasi"
        className="inline-block rounded-lg border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
      >
        ← Kembali ke Katalog Publik
      </Link>

      <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-stone-500">
          <span>{detail.genres?.join(" • ") || "Umum"}</span>
          <span>Rating: {detail.rating?.average ?? "-"}</span>
        </div>

        <h1 className="text-2xl font-bold text-stone-900">{detail.name}</h1>

        <p className="text-xs text-stone-600">
          Bahasa: {detail.language || "-"} • Status: {detail.status || "-"} •
          Tayang Perdana: {detail.premiered || "-"}
        </p>

        <div className="border-t border-stone-100 pt-4">
          <h2 className="text-sm font-bold text-stone-900">Sinopsis</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
            {ringkasanBersih || "Tidak ada ringkasan tersedia."}
          </p>
        </div>
      </div>
    </section>
  );
}
