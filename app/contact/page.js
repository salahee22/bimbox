import ContactForm from '@/components/ContactForm';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Contact - Bibliothèque Harouz BIMBOX | Chéraga, Alger',
  description: 'Contactez la Bibliothèque Harouz BIMBOX à Chéraga. Téléphone: 05.56.80.93.47. Ouvert 7j/7 de 08h00 à 23h30.',
};

const contactInfos = [
  {
    icon: Phone,
    title: 'Téléphone',
    value: '05.56.80.93.47',
    href: 'tel:0556809347',
    color: 'bg-blue-100 text-blue-600',
    note: 'Disponible 08h – 23h30',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: 'Nous écrire',
    href: 'https://wa.me/213556809347',
    color: 'bg-green-100 text-green-600',
    note: 'Réponse rapide garantie',
  },
  {
    icon: MapPin,
    title: 'Adresse',
    value: 'Chéraga, Alger',
    href: 'https://maps.google.com/?q=Cheraga+Alger',
    color: 'bg-orange-100 text-orange-600',
    note: 'Algérie',
  },
  {
    icon: Clock,
    title: 'Horaires',
    value: '08h00 – 23h30',
    color: 'bg-amber-100 text-amber-600',
    note: 'Tous les jours, 7j/7',
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="hero-gradient text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contactez-nous</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Une question, une demande de disponibilité, un devis ? Nous sommes là pour vous aider.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Formulaire */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Envoyer un message</h2>
            <p className="text-gray-500 text-sm mb-7">Nous vous répondrons dans les plus brefs délais.</p>
            <ContactForm />
          </div>

          {/* Infos de contact */}
          <div className="space-y-6">

            {/* Cartes d'infos */}
            {contactInfos.map((info) => (
              <div
                key={info.title}
                className="card-hover bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-5"
              >
                <div className={`${info.color} rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0`}>
                  <info.icon size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{info.title}</p>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-gray-800 font-bold text-lg hover:text-blue-600 transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-800 font-bold text-lg">{info.value}</p>
                  )}
                  {info.note && <p className="text-gray-400 text-xs mt-0.5">{info.note}</p>}
                </div>
              </div>
            ))}

            {/* Carte Google Maps intégrée */}
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <div className="bg-gray-100 h-64 flex items-center justify-center">
                <iframe
                  title="Localisation Bibliothèque Harouz BIMBOX"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25716.37!2d2.9607!3d36.7631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb0fccab9ad7b%3A0x9b8a8a3a8a3a8a3a!2sCh%C3%A9raga%2C%20Alger%2C%20Alg%C3%A9rie!5e0!3m2!1sfr!2sdz!4v1234567890"
                  width="100%"
                  height="256"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
