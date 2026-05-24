import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categorias } from "@/data/plantas";
import type { Planta } from "@/data/plantas";

interface PlantCardProps {
  planta: Planta;
}

export default function PlantCard({ planta }: PlantCardProps) {
  const categoria = categorias.find((c) => c.id === planta.categoria);

  return (
    <Link href={`/plantas/${planta.slug}`} className="card-plant group block">
      <div className="relative h-48 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
        <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
          {planta.imagem}
        </span>
        {categoria && (
          <span
            className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${categoria.cor}`}
          >
            {categoria.nome}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-1 font-serif group-hover:text-primary-700 transition-colors">
          {planta.nomePopular}
        </h3>
        <p className="text-sm text-primary-600 italic mb-3">
          {planta.nomeCientifico}
        </p>
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
          {planta.descricao}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {planta.propriedades.slice(0, 3).map((prop) => (
            <span
              key={prop}
              className="px-2 py-0.5 rounded-full bg-primary-50 text-primary-700 text-xs font-medium"
            >
              {prop}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-primary-700 text-sm font-medium group-hover:gap-2 transition-all">
          Ver detalhes
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
