// app/api/film/route.js
import { NextResponse } from "next/server";
import { getSemuaFilm, setSemuaFilm } from "@/lib/filmStore";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = (searchParams.get("cari") || "").trim().toLowerCase();
  const genre = (searchParams.get("genre") || "").trim();
  const statusParam = (searchParams.get("sudahDitonton") || "")
    .trim()
    .toLowerCase();

  let hasil = [...getSemuaFilm()];

  if (genre && genre !== "Semua") {
    hasil = hasil.filter(
      (item) => item.genre.toLowerCase() === genre.toLowerCase(),
    );
  }

  if (statusParam === "true") {
    hasil = hasil.filter((item) => item.sudahDitonton === true);
  } else if (statusParam === "false") {
    hasil = hasil.filter((item) => item.sudahDitonton === false);
  }

  if (cari) {
    hasil = hasil.filter((item) => item.judul.toLowerCase().includes(cari));
  }

  return NextResponse.json(
    {
      sukses: true,
      jumlah: hasil.length,
      data: hasil,
    },
    { status: 200 },
  );
}

export async function POST(request) {
  try {
    const body = await request.json();
    const judul = String(body?.judul ?? "").trim();
    const genre = String(body?.genre ?? "").trim();
    const tahun = Number(body?.tahun);

    if (!judul || judul.length < 2) {
      return NextResponse.json(
        { sukses: false, pesan: "Judul film wajib diisi minimal 2 karakter." },
        { status: 400 },
      );
    }

    if (!["Sci-Fi", "Drama", "Animasi", "Thriller"].includes(genre)) {
      return NextResponse.json(
        {
          sukses: false,
          pesan:
            "Genre harus salah satu dari: Sci-Fi, Drama, Animasi, Thriller.",
        },
        { status: 400 },
      );
    }

    if (!Number.isInteger(tahun) || tahun < 1900 || tahun > 2030) {
      return NextResponse.json(
        { sukses: false, pesan: "Tahun rilis tidak valid." },
        { status: 400 },
      );
    }

    const daftarSaatIni = getSemuaFilm();
    const nextId =
      daftarSaatIni.length > 0
        ? Math.max(...daftarSaatIni.map((f) => f.id)) + 1
        : 1;

    const filmBaru = {
      id: nextId,
      judul,
      genre,
      tahun,
      sudahDitonton: false,
    };

    setSemuaFilm([...daftarSaatIni, filmBaru]);

    return NextResponse.json(
      {
        sukses: true,
        pesan: "Film baru berhasil ditambahkan ke watchlist.",
        data: filmBaru,
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { sukses: false, pesan: "Format JSON pada body request tidak valid." },
      { status: 400 },
    );
  }
}
