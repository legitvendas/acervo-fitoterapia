"use client";

import { useState, useMemo } from "react";
import { Leaf, SlidersHorizontal } from "lucide-react";
import PlantCard from "@/components/PlantCard";
import SearchBar from "@/components/SearchBar";
import { plantas, categorias, searchPlantas } from "@/data/plantas";

export default function PlantasPage() {
  const [query, setQuery] = useState("");
  const [selectedCategoria, setSelectedCategoria] = useState<string | null>(
    null
  );

  const filteredPlantas = useMemo(() => {
    let results = query ? searchPlantas(query) : plantas;
    if (selectedCategoria) {
      results = results.filter((p) => p.categoria === selectedCategoria);
    }
    return results;
  }, [query, selectedCategoria]);

  return (
    <div className="py-8 md:py-12">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            <Leaf className="w-4 h-4" />
            {plantas.length} plantas catalogadas
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Catálogo de <span className="gradient-text">Plantas Medicinais</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore nossa coleção completa de plantas medicinais. Use a busca e
            os filtros para encontrar exatamente o que você procura.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar
            onSearch={setQuery}
            placeholder="Buscar por nome, propriedade, indicação..."
          />
        </div>

        {/* Category Filters */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-600">
              Filtrar por categoria:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategoria(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !selectedCategoria
                  ? "bg-primary-700 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Todas
            </button>
            {categorias.map((cat) => (
              <button
                key={cat.id}
                onClick={() =>
                  setSelectedCategoria(
                    selectedCategoria === cat.id ? null : cat.id
                  )
                }
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategoria === cat.id
                    ? "bg-primary-700 text-white shadow-md"
                    : `${cat.cor} hover:opacity-80`
                }`}
              >
                {cat.nome}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filteredPlantas.length > 0 ? (
          <>
            <p className="text-sm text-gray-500 mb-6">
              {filteredPlantas.length}{" "}
              {filteredPlantas.length === 1
                ? "planta encontrada"
                : "plantas encontradas"}
              {query && (
                <span>
                  {" "}
                  para &ldquo;<strong>{query}</strong>&rdquo;
                </span>
              )}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPlantas.map((planta) => (
                <PlantCard key={planta.id} planta={planta} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 font-serif">
              Nenhuma planta encontrada
            </h3>
            <p className="text-gray-600 mb-6">
              Tente buscar por outro nome, propriedade ou indicação.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setSelectedCategoria(null);
              }}
              className="btn-secondary"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
