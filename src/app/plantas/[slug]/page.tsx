import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  FlaskConical,
  MapPin,
  Lightbulb,
  Leaf,
  Heart,
  Shield,
} from "lucide-react";
import { plantas, categorias, getPlantaBySlug } from "@/data/plantas";
import type { Metadata } from "next";
import PlantCard from "@/components/PlantCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return plantas.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const planta = getPlantaBySlug(slug);
  if (!planta) return { title: "Planta não encontrada" };

  return {
    title: `${planta.nomePopular} (${planta.nomeCientifico}) - FitoAcervo`,
    description: planta.descricao.substring(0, 160),
    openGraph: {
      title: `${planta.nomePopular} - Propriedades e Indicações`,
      description: planta.descricao.substring(0, 160),
    },
  };
}

export default async function PlantaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const planta = getPlantaBySlug(slug);

  if (!planta) {
    notFound();
  }

  const categoria = categorias.find((c) => c.id === planta.categoria);
  const relatedPlantas = plantas
    .filter((p) => p.categoria === planta.categoria && p.id !== planta.id)
    .slice(0, 3);

  return (
    <div className="py-8 md:py-12">
      <div className="container-custom">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-primary-700 transition-colors">
            Início
          </Link>
          <span>/</span>
          <Link
            href="/plantas"
            className="hover:text-primary-700 transition-colors"
          >
            Plantas
          </Link>
          <span>/</span>
          <span className="text-primary-700 font-medium">
            {planta.nomePopular}
          </span>
        </nav>

        {/* Back Button */}
        <Link
          href="/plantas"
          className="inline-flex items-center gap-2 text-primary-700 hover:text-primary-800 font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao catálogo
        </Link>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl p-12 flex items-center justify-center">
              <span className="text-[10rem] leading-none">{planta.imagem}</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {categoria && (
                <span
                  className={`px-4 py-1.5 rounded-full text-sm font-medium ${categoria.cor}`}
                >
                  {categoria.nome}
                </span>
              )}
              <span className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-600 text-sm font-medium">
                {planta.familia}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2 font-serif">
              {planta.nomePopular}
            </h1>
            <p className="text-xl text-primary-600 italic mb-6">
              {planta.nomeCientifico}
            </p>

            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {planta.descricao}
            </p>

            {/* Quick Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-primary-50">
                <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-sm font-semibold text-primary-800 block">
                    Origem
                  </span>
                  <span className="text-sm text-primary-700">
                    {planta.origem}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-primary-50">
                <Leaf className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-sm font-semibold text-primary-800 block">
                    Partes Utilizadas
                  </span>
                  <span className="text-sm text-primary-700">
                    {planta.partesUtilizadas.join(", ")}
                  </span>
                </div>
              </div>
            </div>

            {/* Properties Tags */}
            <div className="mb-8">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-3">
                <Heart className="w-5 h-5 text-primary-600" />
                Propriedades Medicinais
              </h3>
              <div className="flex flex-wrap gap-2">
                {planta.propriedades.map((prop) => (
                  <span
                    key={prop}
                    className="px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-medium"
                  >
                    {prop}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Indicações */}
          <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-100">
            <h3 className="flex items-center gap-2 text-xl font-bold text-emerald-900 mb-6 font-serif">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              Indicações
            </h3>
            <ul className="space-y-3">
              {planta.indicacoes.map((ind) => (
                <li key={ind} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-2" />
                  <span className="text-emerald-800">{ind}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contraindicações */}
          <div className="p-8 rounded-2xl bg-red-50 border border-red-100">
            <h3 className="flex items-center gap-2 text-xl font-bold text-red-900 mb-6 font-serif">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              Contraindicações
            </h3>
            <ul className="space-y-3">
              {planta.contraindicacoes.map((contra) => (
                <li key={contra} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-red-500 shrink-0 mt-2" />
                  <span className="text-red-800">{contra}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Formas de Uso */}
          <div className="p-8 rounded-2xl bg-blue-50 border border-blue-100">
            <h3 className="flex items-center gap-2 text-xl font-bold text-blue-900 mb-6 font-serif">
              <FlaskConical className="w-6 h-6 text-blue-600" />
              Formas de Uso
            </h3>
            <ul className="space-y-4">
              {planta.formaDeUso.map((uso) => (
                <li key={uso} className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span className="text-blue-800 text-sm leading-relaxed">
                    {uso}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Curiosidades */}
          <div className="p-8 rounded-2xl bg-amber-50 border border-amber-100">
            <h3 className="flex items-center gap-2 text-xl font-bold text-amber-900 mb-6 font-serif">
              <Lightbulb className="w-6 h-6 text-amber-600" />
              Curiosidades
            </h3>
            <p className="text-amber-800 leading-relaxed">
              {planta.curiosidades}
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 mb-12">
          <div className="flex items-start gap-3">
            <Shield className="w-6 h-6 text-gray-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">
                Aviso Importante
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                As informações sobre {planta.nomePopular} são de caráter
                informativo. Consulte um profissional de saúde antes de
                utilizá-la para fins medicinais. A automedicação pode ser
                prejudicial.
              </p>
            </div>
          </div>
        </div>

        {/* Related Plants */}
        {relatedPlantas.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 font-serif">
              Plantas Relacionadas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPlantas.map((p) => (
                <PlantCard key={p.id} planta={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
