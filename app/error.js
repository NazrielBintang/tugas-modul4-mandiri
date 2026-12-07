// app/error.js
"use client";

export default function Error({ error, reset }) {
  return (
    <div className="mx-auto max-w-2xl p-6">
      <div className="space-y-4 rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h2 className="text-lg font-bold">
          Terjadi Kesalahan Saat Memuat Data
        </h2>
        <p className="text-sm text-red-700">
          {error?.message || "Gagal mengambil data dari server atau API."}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-red-800 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
        >
          Coba Muat Ulang
        </button>
      </div>
    </div>
  );
}
