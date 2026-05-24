"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  Leaf,
  Moon,
  Apple,
  Shield,
  Wind,
  Heart,
  Zap,
  Activity,
  Sparkles,
  Sun,
} from "lucide-react";
import PlantCard from "@/components/PlantCard";
import { plantas, categorias } from "@/data/plantas";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Moon,
  Apple,
  Shield,
  Wind,
  Heart,
  Zap,
  Activity,
  Sparkles,
  Leaf,
  Sun,
};

function CategoriasContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat");
  const [selectedCategoria, setSelectedCategoria] = useState<string | null>(
    initialCat
  );

  const filteredPlantas = selectedCategoria
    ? plantas.filter((p) => p.categoria === selectedCategoria)
    : plantas;

  const selectedCatObj = categorias.find((c) => c.id === selectedCategoria);

  return (
    <div className="py-8 md:py-12">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Categorias <span className="gradient-text">Terapêuticas</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore as plantas medicinais organizadas por suas principais
            propriedades terapêuticas e descubra as melhores opções para cada
            necessidade.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-12">
          {categorias.map((cat) => {
            const Icon = iconMap[cat.icone] || Leaf;
            const count = plantas.filter((p) => p.categoria === cat.id).length;
            const isSelected = selectedCategoria === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() =>
                  setSelectedCategoria(isSelected ? null : cat.id)
                }
                className={`p-5 rounded-2xl text-center transition-all duration-300 group ${
                  isSelected
                    ? "bg-primary-700 text-white shadow-lg scale-105"
                    : "bg-white hover:shadow-lg hover:-translate-y-1 border border-gray-100"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110 ${
                    isSelected ? "bg-white/20" : cat.cor
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${isSelected ? "text-white" : ""}`}
                  />
                </div>
                <h3
                  className={`text-sm font-semibold mb-1 ${
                    isSelected ? "text-white" : "text-gray-900"
                  }`}
                >
                  {cat.nome}
                </h3>
                <p
                  className={`text-xs ${
                    isSelected ? "text-primary-200" : "text-gray-500"
                  }`}
                >
                  {count} {count === 1 ? "planta" : "plantas"}
                </p>
              </button>
            );
          })}
        </div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 font-serif">
              {selectedCatObj
                ? `${selectedCatObj.nome}`
                : "Todas as Plantas"}
            </h2>
            <span className="text-sm text-gray-500">
              {filteredPlantas.length}{" "}
              {filteredPlantas.length === 1 ? "resultado" : "resultados"}
            </span>
          </div>

          {selectedCatObj && (
            <button
              onClick={() => setSelectedCategoria(null)}
              className="mb-6 text-sm text-primary-700 hover:text-primary-800 font-medium transition-colors"
            >
              &larr; Ver todas as categorias
            </button>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlantas.map((planta) => (
              <PlantCard key={planta.id} planta={planta} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CategoriasPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-gray-500">Carregando...</div>
      }
    >
      <CategoriasContent />
    </Suspense>
  );
}
