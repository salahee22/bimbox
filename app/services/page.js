import { CheckCircle, Clock, Phone } from 'lucide-react';
import { services } from '@/data/products';

export const metadata = {
  title: 'Nos Services - Photocopie, Impression, Reliure | BIMBOX Chéraga',
  description: 'Services de photocopie, impression couleur et N&B, reliure et scan à Chéraga. Tarifs abordables, qualité professionnelle.',
};

const avantages = [
  'Équipements modernes et régulièrement entretenus',
  'Impression depuis USB, email ou cloud',
  'Formats A4, A3 disponibles',
  'Service rapide, résultat en quelques minutes',
  'Tarifs préférentiels pour les étudiants',
  'Reliure professionnelle pour mémoires et rapports',
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="hero-gradient text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <span className="text-orange-300 font-bold text-sm tracking-widest uppercase">
            Impression & Copie
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-2 mb-4">Nos Services</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Photocopie, impression, reliure et scan — tout sur place, rapidement et à prix abordable.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">

        {/* Grille des services avec tarifs détaillés */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden card-hover"
            >
              {/* Header */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-8 py-6 flex items-center gap-4">
                <span className="text-5xl">{service.icon}</span>
                <div>
                  <h2 className="text-2xl font-extrabold text-white">{service.name}</h2>
                  <p className="text-white/70 arabic text-xl">{service.nameAr}</p>
                </div>
              </div>

              {/* Contenu */}
              <div className="p-6">
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">{service.description}</p>

                {/* Tableau des tarifs */}
                <div className="space-y-3">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                    Tarifs indicatifs
                  </p>
                  {service.items.map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center justify-between py-3 px-4 rounded-xl text-sm ${
                        i % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                      }`}
                    >
                      <span className="text-gray-700 font-medium">{item.label}</span>
                      <span className="font-extrabold text-blue-700 bg-blue-50 px-3 py-1 rounded-full text-xs">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Avantages */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Pourquoi choisir nos services ?
            </h2>
            <p className="text-gray-500 mb-6">
              Chez BIMBOX, nous mettons tout en œuvre pour vous offrir un service de qualité,
              rapide et à des tarifs accessibles à tous.
            </p>
            <ul className="space-y-3">
              {avantages.map((a) => (
                <li key={a} className="flex items-start gap-3 text-gray-700 text-sm">
                  <CheckCircle size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA contact */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white text-center">
            <span className="text-5xl mb-4 block">🖨️</span>
            <h3 className="text-2xl font-bold mb-3">Besoin d&apos;un devis ?</h3>
            <p className="text-blue-100 mb-6 text-sm">
              Pour des impressions en grande quantité ou des besoins spécifiques,
              contactez-nous directement.
            </p>
            <div className="space-y-3">
              <a
                href="tel:0556809347"
                className="flex items-center justify-center gap-2 bg-white text-blue-700 font-bold px-6 py-3 rounded-full hover:bg-blue-50 transition-colors"
              >
                <Phone size={16} /> 05.56.80.93.47
              </a>
              <div className="flex items-center justify-center gap-2 text-blue-200 text-sm">
                <Clock size={14} />
                <span>Ouvert 08h00 – 23h30 · 7j/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
