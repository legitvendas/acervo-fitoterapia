import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Shield,
  Sparkles,
  Search,
  Leaf,
  FlaskConical,
} from "lucide-react";
import PlantCard from "@/components/PlantCard";
import { plantas, categorias } from "@/data/plantas";

const featuredSlugs = [
  "camomila",
  "gengibre",
  "alecrim",
  "babosa",
  "cúrcuma",
  "equinacea",
];
const featuredPlantas = plantas.filter((p) => featuredSlugs.includes(p.slug));

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl">🌿</div>
          <div className="absolute top-20 right-20 text-6xl">🌱</div>
          <div className="absolute bottom-20 left-1/4 text-7xl">🍃</div>
          <div className="absolute bottom-10 right-1/3 text-5xl">🌼</div>
          <div className="absolute top-1/2 right-10 text-6xl">🌸</div>
        </div>

        <div className="relative container-custom py-20 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-primary-200 text-sm font-medium mb-8 backdrop-blur-sm">
            <Leaf className="w-4 h-4" />
            Acervo com mais de {plantas.length} plantas medicinais catalogadas
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            O Poder Curativo
            <br />
            <span className="text-primary-300">da Natureza</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-100 max-w-3xl mx-auto mb-10 leading-relaxed">
            Descubra o fascinante mundo da fitoterapia. Explore nosso acervo
            completo de plantas medicinais com informações científicas sobre
            propriedades, indicações, contraindicações e formas de uso.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/plantas"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary-800 font-semibold hover:bg-primary-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              <Search className="w-5 h-5" />
              Explorar Plantas
            </Link>
            <Link
              href="/sobre"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Sobre a Fitoterapia
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { number: `${plantas.length}+`, label: "Plantas Catalogadas" },
              { number: `${categorias.length}`, label: "Categorias" },
              { number: "100+", label: "Propriedades" },
              { number: "200+", label: "Indicações" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm"
              >
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-primary-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">
              Por que escolher o{" "}
              <span className="gradient-text">FitoAcervo</span>?
            </h2>
            <p className="section-subtitle">
              Reunimos o melhor do conhecimento ancestral com a ciência moderna
              para oferecer informações confiáveis sobre fitoterapia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Informação Completa",
                desc: "Cada planta possui descrição detalhada com propriedades, indicações, contraindicações, formas de uso e curiosidades históricas.",
                color: "bg-blue-50 text-blue-600",
              },
              {
                icon: Shield,
                title: "Segurança em Primeiro Lugar",
                desc: "Destacamos contraindicações e alertas para garantir o uso seguro. Sempre recomendamos consultar um profissional de saúde.",
                color: "bg-red-50 text-red-600",
              },
              {
                icon: FlaskConical,
                title: "Base Científica",
                desc: "Informações baseadas em estudos científicos, farmacopeias oficiais e na tradição da medicina popular brasileira.",
                color: "bg-purple-50 text-purple-600",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 font-serif">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Plants */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                Destaques
              </span>
              <h2 className="section-title mb-0">Plantas em Destaque</h2>
              <p className="text-gray-600 mt-2">
                Conheça algumas das plantas medicinais mais populares e
                estudadas.
              </p>
            </div>
            <Link
              href="/plantas"
              className="btn-secondary shrink-0"
            >
              Ver todas as plantas
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPlantas.map((planta) => (
              <PlantCard key={planta.id} planta={planta} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-16 md:py-24 bg-primary-50/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Explore por Categorias</h2>
            <p className="section-subtitle">
              Encontre plantas medicinais organizadas por suas principais
              propriedades terapêuticas.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categorias.map((cat) => {
              const count = plantas.filter(
                (p) => p.categoria === cat.id
              ).length;
              return (
                <Link
                  key={cat.id}
                  href={`/categorias?cat=${cat.id}`}
                  className="p-5 rounded-2xl bg-white hover:shadow-lg transition-all duration-300 text-center group hover:-translate-y-1"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${cat.cor} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}
                  >
                    <Leaf className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">
                    {cat.nome}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {count} {count === 1 ? "planta" : "plantas"}
                  </p>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/categorias" className="btn-primary">
              Ver todas as categorias
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 to-primary-900 p-10 md:p-16 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white" />
              <div className="absolute -bottom-10 -right-10 w-60 h-60 rounded-full bg-white" />
            </div>
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif">
                A Natureza é a Melhor Farmácia
              </h2>
              <p className="text-primary-100 text-lg max-w-2xl mx-auto mb-8">
                Explore nosso acervo completo e descubra como as plantas
                medicinais podem contribuir para sua saúde e bem-estar de forma
                natural e segura.
              </p>
              <Link
                href="/plantas"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary-800 font-semibold hover:bg-primary-50 transition-all duration-300 shadow-xl"
              >
                Começar a Explorar
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="pb-16">
        <div className="container-custom">
          <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200">
            <div className="flex items-start gap-3">
              <Shield className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-amber-900 mb-1">
                  Aviso Importante
                </h3>
                <p className="text-sm text-amber-800 leading-relaxed">
                  As informações contidas neste site são de caráter informativo e
                  educativo. Não substituem a orientação de um profissional de
                  saúde qualificado. Antes de utilizar qualquer planta medicinal,
                  consulte um médico, farmacêutico ou fitoterapeuta. A
                  automedicação pode ser prejudicial à saúde.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
