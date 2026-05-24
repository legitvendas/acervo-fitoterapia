import Link from "next/link";
import { Leaf, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white mt-20">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-300" />
              </div>
              <span className="text-xl font-bold text-white font-serif">
                FitoAcervo
              </span>
            </Link>
            <p className="text-primary-200 text-sm leading-relaxed max-w-md">
              O maior acervo digital de fitoterapia do Brasil. Reunimos
              conhecimento ancestral com embasamento científico para promover o
              uso seguro e consciente de plantas medicinais.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-300 mb-4">
              Navegação
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-primary-200 hover:text-white transition-colors text-sm"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="/plantas"
                  className="text-primary-200 hover:text-white transition-colors text-sm"
                >
                  Catálogo de Plantas
                </Link>
              </li>
              <li>
                <Link
                  href="/categorias"
                  className="text-primary-200 hover:text-white transition-colors text-sm"
                >
                  Categorias
                </Link>
              </li>
              <li>
                <Link
                  href="/sobre"
                  className="text-primary-200 hover:text-white transition-colors text-sm"
                >
                  Sobre Nós
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-300 mb-4">
              Aviso Legal
            </h3>
            <p className="text-primary-200 text-sm leading-relaxed">
              Este site tem caráter informativo e educativo. Consulte sempre
              um profissional de saúde antes de utilizar qualquer planta
              medicinal. A automedicação pode ser prejudicial à saúde.
            </p>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-300 text-sm">
            &copy; {new Date().getFullYear()} FitoAcervo. Todos os direitos
            reservados.
          </p>
          <p className="flex items-center gap-1 text-primary-300 text-sm">
            Feito com{" "}
            <Heart className="w-4 h-4 text-red-400 fill-red-400" /> e
            conhecimento ancestral
          </p>
        </div>
      </div>
    </footer>
  );
}
