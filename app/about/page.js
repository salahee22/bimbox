import Image from 'next/image';
import { BookOpen, Heart, Star, Users } from 'lucide-react';

export const metadata = {
  title: 'À propos - Bibliothèque Harouz BIMBOX | Chéraga, Alger',
  description: 'Découvrez l\'histoire de la Bibliothèque Harouz BIMBOX, notre mission et nos valeurs.',
};

const values = [
  {
    icon: BookOpen,
    title: 'Le savoir pour tous',
    color: 'bg-blue-100 text-blue-600',
    desc: 'Nous croyons que le livre est un droit, pas un luxe. Nous proposons des prix accessibles pour que chacun puisse lire et apprendre.',
  },
  {
    icon: Heart,
    title: 'Service avec le cœur',
    color: 'bg-orange-100 text-orange-600',
    desc: 'Chaque client est un ami. Nous prenons le temps d\'écouter, de conseiller et d\'aider à trouver le bon produit.',
  },
  {
    icon: Star,
    title: 'Qualité et confiance',
    color: 'bg-amber-100 text-amber-600',
    desc: 'Tous nos produits sont soigneusement sélectionnés pour garantir qualité et authenticité.',
  },
  {
    icon: Users,
    title: 'Communauté locale',
    color: 'bg-green-100 text-green-600',
    desc: 'Nous sommes fiers d\'accompagner les étudiants, les familles et les enseignants de Chéraga depuis des années.',
  },
];

const team = [
  { emoji: '📚', role: 'Livres & Romans', desc: 'Sélection minutieuse de titres pour tous les goûts et tous les âges.' },
  { emoji: '✏️', role: 'Fournitures Scolaires', desc: 'Tout pour la rentrée : sacs, cahiers, stylos, calculatrices et plus encore.' },
  { emoji: '🎁', role: 'Cadeaux & Jouets', desc: 'Des idées cadeaux originales et des jouets éducatifs de qualité.' },
  { emoji: '🖨️', role: 'Services Impression', desc: 'Photocopie, impression, reliure et scan à des tarifs abordables.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">

      {/* Header */}
      <div className="hero-gradient text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Notre Histoire</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Depuis des années, la Bibliothèque Harouz - BIMBOX est au cœur de la vie
            culturelle et scolaire de Chéraga.
          </p>
        </div>
      </div>

      {/* Histoire */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Texte */}
            <div className="space-y-5">
              <div>
                <span className="text-orange-500 font-bold text-sm tracking-widest uppercase">
                  Notre histoire
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
                  Une librairie au service de sa communauté
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                La Bibliothèque Harouz - BIMBOX est née d&apos;une passion pour les livres et d&apos;un
                désir profond de rendre la culture et le savoir accessibles à tous les habitants
                de Chéraga et des alentours.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Au fil des années, nous avons grandi avec notre communauté, élargissant notre
                offre pour répondre à tous les besoins : des livres scolaires aux romans, des
                fournitures de bureau aux jouets éducatifs, sans oublier nos services
                d&apos;impression et de photocopie.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Aujourd&apos;hui, BIMBOX c&apos;est une équipe dévouée, des horaires étendus (08h00 – 23h30,
                7 jours sur 7) et la volonté constante de vous offrir le meilleur service possible.
              </p>

              {/* Stats rapides */}
              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
                {[
                  { value: '7j/7', label: 'Ouverture' },
                  { value: '5000+', label: 'Références' },
                  { value: '100%', label: 'Satisfait' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-2xl font-extrabold text-blue-700">{stat.value}</p>
                    <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visuel */}
            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-3xl p-10 text-center">
              <div className="relative mx-auto mb-6 h-24 w-24 overflow-hidden rounded-2xl border-4 border-yellow-600 shadow-xl">
                <Image
                  src="/logobimbox.jpeg"
                  alt="Logo Bibliothèque Harouz BIMBOX"
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Bibliothèque Harouz</h3>
              <p className="text-yellow-500 font-extrabold text-xl tracking-widest mb-4">BIMBOX</p>
              <p className="arabic text-2xl text-gray-600 mb-6">مكتبة هاروز - بيمبوكس</p>
              <div className="bg-white rounded-2xl px-6 py-4 shadow-sm inline-block">
                <p className="text-gray-700 font-semibold">📍 Chéraga, Alger, Algérie</p>
                <p className="text-gray-500 text-sm mt-1">📞 05.56.80.93.47</p>
                <p className="text-gray-500 text-sm mt-1">🕐 08h00 – 23h30 · Tous les jours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-orange-500 font-bold text-sm tracking-widest uppercase">Ce qui nous guide</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-4">Nos Valeurs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val) => (
              <div
                key={val.title}
                className="card-hover bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center"
              >
                <div className={`${val.color} rounded-2xl w-14 h-14 flex items-center justify-center mx-auto mb-4`}>
                  <val.icon size={26} />
                </div>
                <h3 className="font-bold text-gray-800 mb-3">{val.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ce que nous proposons */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Ce que nous proposons</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {team.map((item) => (
              <div
                key={item.role}
                className="card-hover flex items-start gap-5 bg-gradient-to-r from-blue-50 to-white rounded-2xl p-6 border border-blue-100"
              >
                <span className="text-4xl flex-shrink-0">{item.emoji}</span>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{item.role}</h3>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
