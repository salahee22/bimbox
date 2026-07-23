import { Clock, MapPin, Phone, Calendar } from 'lucide-react';

const infoCards = [
  {
    icon: Clock,
    title: 'Horaires d\'ouverture',
    titleAr: 'ساعات العمل',
    color: 'bg-blue-600',
    content: (
      <div className="space-y-1">
        <p className="text-gray-700 font-semibold">Tous les jours</p>
        <p className="text-3xl font-extrabold text-blue-700">08h00 – 23h30</p>
        <p className="text-gray-500 text-sm">Y compris les week-ends et jours fériés</p>
      </div>
    ),
  },
  {
    icon: MapPin,
    title: 'Notre adresse',
    titleAr: 'العنوان',
    color: 'bg-orange-500',
    content: (
      <div className="space-y-1">
        <p className="text-gray-700 font-semibold">Chéraga, Alger</p>
        <p className="text-gray-500 text-sm">Algérie</p>
        <a
          href="https://maps.google.com/?q=Cheraga+Alger"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-orange-600 font-semibold text-sm hover:underline mt-2"
        >
          Voir sur la carte →
        </a>
      </div>
    ),
  },
  {
    icon: Phone,
    title: 'Nous contacter',
    titleAr: 'اتصل بنا',
    color: 'bg-green-600',
    content: (
      <div className="space-y-2">
        <a
          href="tel:0556809347"
          className="block text-2xl font-extrabold text-green-700 hover:text-green-800 transition-colors"
        >
          05.56.80.93.47
        </a>
        <a
          href="https://wa.me/213556809347"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-100 text-green-700 font-semibold text-sm px-3 py-1.5 rounded-full hover:bg-green-200 transition-colors"
        >
          💬 WhatsApp
        </a>
      </div>
    ),
  },
  {
    icon: Calendar,
    title: 'Toute l\'année',
    titleAr: 'طوال السنة',
    color: 'bg-amber-500',
    content: (
      <div className="space-y-1">
        <p className="text-gray-700 font-semibold">Ouvert 365 jours/an</p>
        <p className="text-gray-500 text-sm">Pas de fermeture annuelle</p>
        <p className="text-amber-600 font-semibold text-sm mt-2">
          📚 Rentrée scolaire : stock complet
        </p>
      </div>
    ),
  },
];

export default function InfoSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">

      {/* Décoration de fond */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
          <div className="grid grid-cols-12 gap-4 h-full">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i} className="text-white text-2xl">📚</div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Titre */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Informations Pratiques
          </h2>
          <p className="text-blue-200 text-lg">
            Retrouvez-nous à Chéraga, tous les jours de la semaine
          </p>
        </div>

        {/* Grille d'infos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoCards.map((card) => (
            <div
              key={card.title}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/15 hover:bg-white/20 transition-all duration-300 card-hover"
            >
              <div className={`${card.color} rounded-xl w-12 h-12 flex items-center justify-center mb-4 shadow-lg`}>
                <card.icon size={22} className="text-white" />
              </div>
              <h3 className="font-bold text-white text-lg mb-1">{card.title}</h3>
              <p className="text-blue-200 text-sm arabic mb-3">{card.titleAr}</p>
              <div>{card.content}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
