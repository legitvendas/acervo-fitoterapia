import {
  Leaf,
  Heart,
  BookOpen,
  Users,
  Shield,
  FlaskConical,
  Globe,
  Clock,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre a Fitoterapia - FitoAcervo",
  description:
    "Conheça a história da fitoterapia, seus princípios e como o FitoAcervo trabalha para preservar e difundir o conhecimento sobre plantas medicinais.",
};

export default function SobrePage() {
  return (
    <div className="py-8 md:py-12">
      <div className="container-custom">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            <BookOpen className="w-4 h-4" />
            Sobre o FitoAcervo
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">
            A Arte Milenar da
            <br />
            <span className="gradient-text">Fitoterapia</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A fitoterapia é a ciência que estuda a utilização de plantas
            medicinais para a prevenção, tratamento e cura de doenças. É uma
            das práticas terapêuticas mais antigas da humanidade, presente em
            todas as civilizações desde o início dos tempos.
          </p>
        </div>

        {/* History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 font-serif">
              Uma História que Atravessa Milênios
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Desde os primórdios da civilização, o ser humano observou que
                determinadas plantas possuíam propriedades capazes de aliviar
                dores, curar feridas e tratar enfermidades. Registros
                arqueológicos indicam que o uso de plantas medicinais remonta a
                pelo menos 60.000 anos, quando os Neandertais já utilizavam
                plantas como mil-folhas e camomila.
              </p>
              <p>
                No Egito Antigo, o Papiro de Ebers (1550 a.C.) é considerado o
                mais antigo tratado médico conhecido, listando mais de 700
                substâncias vegetais e 800 receitas. Na China, o imperador Shen
                Nung catalogou 365 ervas medicinais em 2700 a.C.
              </p>
              <p>
                Hipócrates, o pai da medicina ocidental, documentou o uso de mais
                de 400 plantas medicinais. Na tradição indígena brasileira,
                milhares de espécies vegetais são utilizadas há séculos para os
                mais diversos fins terapêuticos.
              </p>
              <p>
                Hoje, a Organização Mundial da Saúde (OMS) reconhece a
                fitoterapia como prática terapêutica válida e estima que 80% da
                população mundial utiliza plantas medicinais como parte de seus
                cuidados primários de saúde.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {[
              {
                icon: Clock,
                year: "60.000 a.C.",
                title: "Primeiros Registros",
                desc: "Neandertais utilizavam plantas medicinais como camomila e mil-folhas.",
              },
              {
                icon: Globe,
                year: "2700 a.C.",
                title: "China Antiga",
                desc: "Imperador Shen Nung cataloga 365 ervas medicinais.",
              },
              {
                icon: BookOpen,
                year: "1550 a.C.",
                title: "Papiro de Ebers",
                desc: "Egito Antigo produz o mais antigo tratado médico com 700+ substâncias vegetais.",
              },
              {
                icon: FlaskConical,
                year: "400 a.C.",
                title: "Hipócrates",
                desc: "O pai da medicina documenta o uso de mais de 400 plantas medicinais.",
              },
              {
                icon: Heart,
                year: "Século XXI",
                title: "Era Moderna",
                desc: "OMS reconhece a fitoterapia e estima que 80% da população mundial usa plantas medicinais.",
              },
            ].map((item) => (
              <div
                key={item.year}
                className="flex gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">
                    {item.year}
                  </span>
                  <h3 className="font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Principles */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 font-serif">
              Princípios da Fitoterapia Moderna
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A fitoterapia moderna combina o conhecimento ancestral com
              metodologias científicas rigorosas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FlaskConical,
                title: "Evidência Científica",
                desc: "Uso baseado em estudos clínicos, ensaios farmacológicos e farmacopeias oficiais.",
                color: "bg-purple-50 text-purple-600",
              },
              {
                icon: Shield,
                title: "Segurança",
                desc: "Conhecimento das contraindicações, interações medicamentosas e doses adequadas.",
                color: "bg-red-50 text-red-600",
              },
              {
                icon: Leaf,
                title: "Sustentabilidade",
                desc: "Cultivo responsável e preservação da biodiversidade e dos saberes tradicionais.",
                color: "bg-green-50 text-green-600",
              },
              {
                icon: Users,
                title: "Acessibilidade",
                desc: "Democratização do conhecimento fitoterápico para todas as pessoas.",
                color: "bg-blue-50 text-blue-600",
              },
            ].map((principle) => (
              <div
                key={principle.title}
                className="p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-lg transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${principle.color} flex items-center justify-center mb-4`}
                >
                  <principle.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 font-serif">
                  {principle.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {principle.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* About FitoAcervo */}
        <div className="rounded-3xl bg-gradient-to-br from-primary-700 to-primary-900 p-10 md:p-16 text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif">
            Sobre o FitoAcervo
          </h2>
          <p className="text-primary-100 text-lg max-w-3xl mx-auto leading-relaxed mb-8">
            O FitoAcervo nasceu com a missão de preservar, organizar e difundir
            o conhecimento sobre plantas medicinais de forma acessível e
            confiável. Acreditamos que a fitoterapia é um patrimônio da
            humanidade que merece ser compartilhado com responsabilidade.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              {
                icon: BookOpen,
                title: "Educação",
                desc: "Compartilhar conhecimento de qualidade sobre plantas medicinais",
              },
              {
                icon: Shield,
                title: "Responsabilidade",
                desc: "Promover o uso seguro e consciente da fitoterapia",
              },
              {
                icon: Heart,
                title: "Preservação",
                desc: "Valorizar a sabedoria ancestral e a biodiversidade",
              },
            ].map((mission) => (
              <div
                key={mission.title}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm"
              >
                <mission.icon className="w-8 h-8 text-primary-300 mx-auto mb-3" />
                <h3 className="text-white font-semibold mb-2">
                  {mission.title}
                </h3>
                <p className="text-primary-200 text-sm">{mission.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="p-8 rounded-2xl bg-amber-50 border border-amber-200">
          <div className="flex items-start gap-4">
            <Shield className="w-8 h-8 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-bold text-amber-900 mb-2 font-serif">
                Aviso Legal e Ético
              </h3>
              <p className="text-amber-800 leading-relaxed mb-4">
                O FitoAcervo é um projeto educativo e informativo. As
                informações aqui contidas não substituem a consulta com
                profissionais de saúde qualificados (médicos, farmacêuticos,
                fitoterapeutas).
              </p>
              <ul className="space-y-2 text-sm text-amber-800">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  Sempre consulte um profissional de saúde antes de utilizar
                  qualquer planta medicinal.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  A automedicação pode ser prejudicial à saúde, especialmente
                  para gestantes, lactantes, crianças e idosos.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  Plantas medicinais podem interagir com medicamentos alopáticos.
                  Informe seu médico sobre qualquer uso.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  Respeite as dosagens recomendadas e os períodos de uso indicados.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
