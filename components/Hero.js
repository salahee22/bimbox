'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone, Clock, MapPin } from 'lucide-react';

const stats = [
  { value: '5000+', label: 'Titres disponibles' },
  { value: '15+', label: 'Années d\'expérience' },
  { value: '7j/7', label: 'Ouvert tous les jours' },
  { value: '08h-23h', label: 'Horaires étendus' },
];

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden hero-gradient">

      {/* Motifs décoratifs de fond */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/5 rounded-full" />

        {/* Cercles décoratifs flottants */}
        <div className="absolute top-16 right-1/4 w-4 h-4 bg-amber-400 rounded-full opacity-70 animate-float" />
        <div className="absolute bottom-32 left-1/4 w-6 h-6 bg-orange-400 rounded-full opacity-60 animate-float delay-300" />
        <div className="absolute top-1/3 right-16 w-3 h-3 bg-blue-200 rounded-full opacity-80 animate-float delay-500" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-16">

          {/* Contenu texte */}
          <div className="text-white space-y-8">

            

            {/* Titre principal */}
            <div className="space-y-2 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold leading-tight">
                Bibliothèque{' '}
                <span className="text-brand-blue">Herrouz</span>
              </h1>
              <p className="text-3xl md:text-4xl font-black tracking-widest text-brand-blue">
                BIMBOX
              </p>
              <p className="text-xl md:text-2xl text-white mt-3 leading-relaxed">
                Livres · Papeterie · Services
              </p>
              <p className="arabic text-2xl text-blue-100 mt-1">
                مكتبة هاروز - بيمبوكس
              </p>
            </div>

            {/* Description */}
            <p className="text-white text-lg leading-relaxed max-w-lg animate-fade-in-up delay-200">
              Depuis des années, nous accompagnons étudiants, parents et enseignants
              avec une large sélection de livres, fournitures scolaires et services d&apos;impression
              de qualité.
            </p>

            {/* Informations rapides */}
            <div className="flex flex-col sm:flex-row gap-4 text-sm animate-fade-in-up delay-300">
              <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-3">
                <Clock size={16} className="text-amber-400" />
                <span>08h00 – 23h30 · Tous les jours</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-3">
                <MapPin size={16} className="text-amber-400" />
                <span>Chéraga, Alger</span>
              </div>
            </div>

            {/* Boutons CTA */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-400">
  <Link href="/catalog" className="btn-yellow text-center justify-center">
    Voir le catalogue
    <ArrowRight size={18} />
  </Link>
</div>
          </div>

          {/* Carte visuelle droite */}
          <div className="hidden lg:block relative animate-fade-in delay-300">
            <div className="relative">
              {/* Carte principale */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="text-center mb-8">
                  <div className="relative mx-auto mb-4 h-20 w-20 overflow-hidden rounded-2xl border-2 border-white/30 bg-white/20">
                    <Image
                      src="/logobimbox.jpeg"
                      alt="Logo Bibliothèque Harouz BIMBOX"
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <h2 className="text-white font-bold text-xl">Nos catégories</h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: '📚', label: 'Livres & Romans', count: '2000+' },
                    { icon: '✏️', label: 'Articles Scolaires', count: '500+' },
                    { icon: '🎁', label: 'Jouets & Cadeaux', count: '300+' },
                    { icon: '🖨️', label: 'Services Impression', count: '6 services' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="bg-white/15 rounded-2xl p-4 text-center hover:bg-white/25 transition-colors cursor-pointer"
                    >
                      <span className="text-3xl">{item.icon}</span>
                      <p className="text-white text-xs font-semibold mt-2 leading-tight">{item.label}</p>
                      <p className="text-amber-300 text-xs font-bold mt-1">{item.count}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Badge flottant horaires */}
              <div className="absolute -bottom-6 -left-6 bg-orange-500 rounded-2xl px-6 py-4 shadow-xl animate-float">
                <p className="text-white font-bold text-sm">🕐 Ouvert jusqu&apos;à</p>
                <p className="text-white font-extrabold text-2xl">23h30</p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-10 animate-fade-in-up delay-500">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/15"
            >
              <p className="text-2xl md:text-3xl font-extrabold text-amber-400">{stat.value}</p>
              <p className="text-blue-100 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Vague décorative en bas */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
