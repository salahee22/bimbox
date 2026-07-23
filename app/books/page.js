'use client';
 
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Star, BookOpen, Filter } from 'lucide-react';
import { books, bookCategories, languageLabels } from '@/data/books';
 
function StarRating({ rating, small }) {
  return (
    <div className={`flex items-center gap-0.5 ${small ? 'text-xs' : 'text-sm'}`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={small ? 11 : 13}
          className={s <= Math.round(rating) ? 'fill-brand-yellow text-brand-yellow' : 'text-gray-300'}
        />
      ))}
    </div>
  );
}
 
function BookCard({ book }) {
  const isLow = book.stock > 0 && book.stock <= 3;
  const isOut = book.stock === 0;
 
  return (
    <Link href={`/books/${book.id}`}
      className="card-hover group bg-white rounded-2xl border-2 border-yellow-100 shadow-sm overflow-hidden flex flex-col relative"
    >
      {/* Couverture */}
      <div
        className="h-44 flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: book.coverColor + '18' }}
      >
        {/* Badges */}
        {book.bestSeller && (
          <span className="absolute top-2 left-2 bg-brand-yellow text-brand-blue text-xs font-extrabold px-2 py-1 rounded-full shadow">
            👑 Best-seller
          </span>
        )}
        {isOut && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            Épuisé
          </span>
        )}
        {isLow && !isOut && (
          <span className="absolute top-2 right-2 bg-orange-400 text-white text-xs font-bold px-2 py-1 rounded-full">
            Derniers
          </span>
        )}
        {/* Icône livre */}
        <div
          className="w-24 h-32 rounded-lg shadow-lg flex items-center justify-center text-5xl"
          style={{ backgroundColor: book.coverColor }}
        >
          <span>{book.cover}</span>
        </div>
      </div>
 
      {/* Infos */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        {/* Langues */}
        <div className="flex gap-1 flex-wrap">
          {book.language.map((l) => (
            <span key={l} className={`text-xs px-2 py-0.5 rounded-full font-semibold ${languageLabels[l]?.color}`}>
              {languageLabels[l]?.flag} {languageLabels[l]?.label}
            </span>
          ))}
        </div>
 
        <h3 className="font-extrabold text-brand-blue text-sm leading-tight group-hover:text-brand-blue2 transition-colors line-clamp-2">
          {book.title}
        </h3>
        <p className="text-blue-400 text-xs font-semibold">{book.author}</p>
 
        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={book.rating} small />
          <span className="text-xs text-gray-400">({book.reviewCount})</span>
        </div>
 
        {/* Prix + Stock */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-yellow-100">
          <span className="text-brand-blue font-extrabold text-lg">
            {book.price} <span className="text-xs font-normal text-gray-400">DA</span>
          </span>
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${
            isOut ? 'bg-red-50 text-red-500' :
            isLow ? 'bg-orange-50 text-orange-600' :
            'bg-green-50 text-green-600'
          }`}>
            {isOut ? '✕ Épuisé' : `✓ ${book.stock} en stock`}
          </span>
        </div>
      </div>
 
      {/* Barre jaune hover */}
      <div className="h-1 bg-brand-yellow w-0 group-hover:w-full transition-all duration-500" />
    </Link>
  );
}
 
export default function BooksPage() {
  const [search, setSearch]     = useState('');
  const [category, setCategory] = useState('all');
  const [lang, setLang]         = useState('all');
  const [sort, setSort]         = useState('popular');
 
  const filtered = useMemo(() => {
    let res = books.filter((b) => {
      const matchSearch   = b.title.toLowerCase().includes(search.toLowerCase()) ||
                            b.author.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'all' || b.category === category;
      const matchLang     = lang === 'all' || b.language.includes(lang);
      return matchSearch && matchCategory && matchLang;
    });
 
    if (sort === 'popular')  res = [...res].sort((a, b) => b.reviewCount - a.reviewCount);
    if (sort === 'rating')   res = [...res].sort((a, b) => b.rating - a.rating);
    if (sort === 'price-asc')  res = [...res].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') res = [...res].sort((a, b) => b.price - a.price);
    if (sort === 'newest')   res = [...res].sort((a, b) => b.year - a.year);
    return res;
  }, [search, category, lang, sort]);
 
  return (
    <div className="min-h-screen bg-gray-50">
 
      {/* ── Header ── */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #F9C000 0%, #FFD740 45%, #2255B4 75%, #1A3F8F 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {['📚','📖','📕','📗','📘','📙'].map((e, i) => (
            <span key={i} className="absolute text-4xl opacity-10 animate-float"
              style={{ top: `${10 + i * 15}%`, left: `${5 + i * 15}%`, animationDelay: `${i * 0.5}s` }}
            >{e}</span>
          ))}
        </div>
        <div className="container mx-auto px-4 py-16 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white font-bold text-sm mb-4">
            <BookOpen size={16} /> Notre Librairie
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
            📚 Les <span className="text-brand-yellow">Livres</span>
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
            Romans, histoire, religion, enfants, scolaire et plus encore —
            en français, arabe et anglais.
          </p>
 
          {/* Barre de recherche */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un titre ou un auteur..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-brand-blue text-sm shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-yellow"
            />
          </div>
        </div>
        <svg viewBox="0 0 1440 40" fill="none" className="block">
          <path d="M0 40L1440 40L1440 10C1200 40 960 0 720 10C480 20 240 0 0 10Z" fill="#F9FAFB"/>
        </svg>
      </div>
 
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
 
          {/* ── Sidebar filtres ── */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border-2 border-yellow-100 p-5 sticky top-24 space-y-6">
 
              {/* Catégories */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Filter size={16} className="text-brand-blue" />
                  <p className="font-extrabold text-brand-blue text-sm">Catégories</p>
                </div>
                <div className="space-y-1">
                  {bookCategories.map((cat) => (
                    <button key={cat.id} onClick={() => setCategory(cat.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        category === cat.id
                          ? 'bg-brand-blue text-white shadow-sm'
                          : 'text-brand-blue hover:bg-yellow-50'
                      }`}
                    >
                      {cat.icon} {cat.label}
                    </button>
                  ))}
                </div>
              </div>
 
              {/* Langue */}
              <div>
                <p className="font-extrabold text-brand-blue text-sm mb-3">🌐 Langue</p>
                <div className="space-y-1">
                  {[
                    { id: 'all', label: 'Toutes les langues' },
                    { id: 'fr', label: '🇫🇷 Français' },
                    { id: 'ar', label: '🇩🇿 Arabe' },
                    { id: 'en', label: 'EN Anglais' },
                  ].map((l) => (
                    <button key={l.id} onClick={() => setLang(l.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                        lang === l.id ? 'bg-brand-yellow text-brand-blue' : 'text-brand-blue/70 hover:bg-yellow-50'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
 
              {/* Réinitialiser */}
              {(category !== 'all' || lang !== 'all' || search) && (
                <button onClick={() => { setCategory('all'); setLang('all'); setSearch(''); }}
                  className="w-full text-center text-xs text-orange-600 font-bold hover:underline"
                >
                  ✕ Réinitialiser les filtres
                </button>
              )}
            </div>
          </aside>
 
          {/* ── Grille livres ── */}
          <div className="flex-1">
            {/* Barre tri + résultats */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <p className="text-brand-blue font-semibold text-sm">
                <span className="text-2xl font-black">{filtered.length}</span> livre(s) trouvé(s)
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="text-sm border-2 border-yellow-200 rounded-xl px-3 py-2 text-brand-blue font-semibold focus:outline-none focus:border-brand-blue bg-white"
              >
                <option value="popular">Plus populaires</option>
                <option value="rating">Mieux notés</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="newest">Plus récents</option>
              </select>
            </div>
 
            {filtered.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-2xl border-2 border-yellow-100">
                <span className="text-6xl">📭</span>
                <p className="text-brand-blue font-bold text-lg mt-4">Aucun livre trouvé</p>
                <p className="text-gray-400 text-sm mt-1">Essayez d&apos;autres mots-clés ou filtres</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((book) => <BookCard key={book.id} book={book} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}