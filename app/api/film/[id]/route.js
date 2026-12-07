// app/api/film/[id]/route.js
import { NextResponse } from "next/server";
import { getSemuaFilm, setSemuaFilm } from "@/lib/filmStore";

export async function GET(request, context) {
  const { id } = await context.params;
  const filmId = Number(id);

  if (!Number.isInteger(filmId) || filmId <= 0) {
    return NextResponse.json(
      { sukses: false, pesan: "ID film harus berupa angka positif." },
      { status: 400 },
    );
  }

  const film = getSemuaFilm().find((item) => item.id === filmId);
  if (!film) {
    return NextResponse.json(
      { sukses: false, pesan: "Film tidak ditemukan." },
      { status: 404 },
    );
  }

  return NextResponse.json({ sukses: true, data: film }, { status: 200 });
}

export async function PATCH(request, context) {
  const { id } = await context.params;
  const filmId = Number(id);

  if (!Number.isInteger(filmId) || filmId <= 0) {
    return NextResponse.json(
      { sukses: false, pesan: "ID film tidak valid." },
      { status: 400 },
    );
  }

  try {
    const body = await request.json();
    const daftarSaatIni = getSemuaFilm();
    const index = daftarSaatIni.findIndex((item) => item.id === filmId);

    if (index === -1) {
      return NextResponse.json(
        { sukses: false, pesan: "Film tidak ditemukan." },
        { status: 404 },
      );
    }

    const itemLama = daftarSaatIni[index];
    const updateData = { ...itemLama };

    if (typeof body?.sudahDitonton === "boolean") {
      updateData.sudahDitonton = body.sudahDitonton;
    }

    if (body?.tahun !== undefined) {
      const tahunBaru = Number(body.tahun);
      if (
        !Number.isInteger(tahunBaru) ||
        tahunBaru < 1900 ||
        tahunBaru > 2030
      ) {
        return NextResponse.json(
          { sukses: false, pesan: "Tahun rilis harus valid." },
          { status: 400 },
        );
      }
      updateData.tahun = tahunBaru;
    }

    const daftarBaru = [...daftarSaatIni];
    daftarBaru[index] = updateData;
    setSemuaFilm(daftarBaru);

    return NextResponse.json(
      {
        sukses: true,
        pesan: "Data film berhasil diperbarui.",
        data: updateData,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { sukses: false, pesan: "Format JSON tidak valid." },
      { status: 400 },
    );
  }
}

export async function DELETE(request, context) {
  const { id } = await context.params;
  const filmId = Number(id);

  if (!Number.isInteger(filmId) || filmId <= 0) {
    return NextResponse.json(
      { sukses: false, pesan: "ID film tidak valid." },
      { status: 400 },
    );
  }

  const daftarSaatIni = getSemuaFilm();
  const ada = daftarSaatIni.some((item) => item.id === filmId);

  if (!ada) {
    return NextResponse.json(
      { sukses: false, pesan: "Film tidak ditemukan." },
      { status: 404 },
    );
  }

  setSemuaFilm(daftarSaatIni.filter((item) => item.id !== filmId));

  return NextResponse.json(
    { sukses: true, pesan: "Film berhasil dihapus dari watchlist." },
    { status: 200 },
  );
}
