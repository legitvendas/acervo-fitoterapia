"use client";

import Link from "next/link";
import { useState } from "react";
import { Leaf, Menu, X, Search } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-card">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-primary-700 flex items-center justify-center group-hover:bg-primary-800 transition-colors">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-primary-800 font-serif">
                FitoAcervo
              </span>
              <span className="hidden sm:block text-xs text-primary-600">
                Fitoterapia & Plantas Medicinais
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary-700 font-medium transition-colors"
            >
              Início
            </Link>
            <Link
              href="/plantas"
              className="text-gray-700 hover:text-primary-700 font-medium transition-colors"
            >
              Plantas
            </Link>
            <Link
              href="/categorias"
              className="text-gray-700 hover:text-primary-700 font-medium transition-colors"
            >
              Categorias
            </Link>
            <Link
              href="/sobre"
              className="text-gray-700 hover:text-primary-700 font-medium transition-colors"
            >
              Sobre
            </Link>
            <Link
              href="/plantas"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="text-sm font-medium">Buscar</span>
            </Link>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            <nav className="flex flex-col gap-2 pt-4">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-700 font-medium transition-colors"
              >
                Início
              </Link>
              <Link
                href="/plantas"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-700 font-medium transition-colors"
              >
                Plantas
              </Link>
              <Link
                href="/categorias"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-700 font-medium transition-colors"
              >
                Categorias
              </Link>
              <Link
                href="/sobre"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-700 font-medium transition-colors"
              >
                Sobre
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
