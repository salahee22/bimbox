import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin, Clock, Facebook, Instagram, Mail } from 'lucide-react';

const quickLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/catalog', label: 'Catalogue' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
];

const catalogLinks = [
  { href: '/catalog?category=livres', label: '📚 Livres & Romans' },
  { href: '/catalog?category=scolaire', label: '✏️ Articles Scolaires' },
  { href: '/catalog?category=jouets', label: '🎁 Jouets & Cadeaux' },
  { href: '/catalog?category=bureautique', label: '🏢 Bureautique' },
  { href: '/services', label: '🖨️ Services Impression' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">

      {/* Section principale */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Colonne 1 : Identité */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-yellow-500">
                <Image
                  src="/logobimbox.jpeg"
                  alt="Logo Bibliothèque Harouz BIMBOX"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="font-bold text-white text-sm">Bibliothèque Harouz</p>
                <p className="text-yellow-400 font-extrabold text-xs tracking-widest">BIMBOX</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Votre librairie de confiance à Chéraga. Livres, papeterie, jouets
              éducatifs et services d&apos;impression depuis des années.
            </p>
            <p className="arabic text-base text-gray-400">مكتبة هاروز - بيمبوكس</p>

            {/* Réseaux sociaux */}
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 bg-blue-700 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook size={16} className="text-white" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 bg-gradient-to-br from-pink-600 to-orange-500 hover:opacity-90 rounded-lg flex items-center justify-center transition-opacity"
              >
                <Instagram size={16} className="text-white" />
              </a>
              <a
                href="https://wa.me/213556809347"
                aria-label="WhatsApp"
                className="w-9 h-9 bg-green-600 hover:bg-green-500 rounded-lg flex items-center justify-center transition-colors text-white text-sm font-bold"
              >
                💬
              </a>
            </div>
          </div>

          {/* Colonne 2 : Liens rapides */}
          <div>
            <h3 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">
              Navigation
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors text-sm flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Catalogue */}
          <div>
            <h3 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">
              Nos Rayons
            </h3>
            <ul className="space-y-3">
              {catalogLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Coordonnées */}
          <div>
            <h3 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">
              Contact & Horaires
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-white font-semibold">Chéraga, Alger</p>
                  <p className="text-xs text-gray-400">Algérie</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-orange-400 flex-shrink-0" />
                <a href="tel:0556809347" className="text-sm hover:text-white transition-colors">
                  05.56.80.93.47
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={16} className="text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-white font-semibold">08h00 – 23h30</p>
                  <p className="text-xs text-gray-400">Tous les jours, 7j/7</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-orange-400 flex-shrink-0" />
                <a
                  href="https://wa.me/213556809347"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  WhatsApp disponible
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barre de copyright */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Bibliothèque Harouz - BIMBOX. Tous droits réservés.
          </p>
          <p className="text-xs text-gray-600">
            Chéraga, Alger, Algérie
          </p>
        </div>
      </div>
    </footer>
  );
}
