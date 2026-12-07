// app/layout.js
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "CineVault — Watchlist & Katalog Film",
  description:
    "Aplikasi Watchlist Film dan Katalog API Publik menggunakan Next.js 16 App Router.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        <header className="border-b border-stone-200 bg-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link href="/" className="text-base font-bold text-stone-900">
              CineVault Film
            </Link>

            <nav className="flex flex-wrap items-center gap-5 text-sm font-medium text-stone-700">
              <Link href="/" className="hover:text-stone-950">
                Watchlist Film
              </Link>
              <Link href="/rekomendasi" className="hover:text-stone-950">
                Katalog Film
              </Link>
              <Link href="/api/film" className="hover:text-stone-950">
                JSON API
              </Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}
