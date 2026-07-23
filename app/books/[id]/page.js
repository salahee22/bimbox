'use client';
 
import { useState } from 'react';
import Link from 'next/link';
import { Star, ArrowLeft, BookOpen, Phone, MessageCircle, ChevronRight, Send, ThumbsUp } from 'lucide-react';
import { books, bookCategories, languageLabels } from '@/data/books';
import { notFound } from 'next/navigation';
 
/* ── Composant étoiles ── */
function StarRating({ value, interactive, onChange }) {
  const [hovered, setHovered] = useState(0);
  const display = hovered || value;
 
  if (!interactive) {
    return (
      <div className="flex items-center gap-0.5">
        {[1,2,3,4,5].map((s) => (
          <Star key={s} size={14}
            className={s <= Math.round(value) ? 'fill-brand-yellow text-brand-yellow' : 'text-gray-200'}
          />
        ))}
      </div>
    );
  }
 
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map((s) => (
        <button key={s}
          type="button"
          onMouseEnter={() => setHovered(s)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(s)}
        >
          <Star size={24}
            className={`transition-colors cursor-pointer ${
              s <= display ? 'fill-brand-yellow text-brand-yellow' : 'text-gray-200 hover:text-brand-yellow'
            }`}
          />
        </button>
      ))}
    </div>
  );
}
 
/* ── Badge langue ── */
function LangBadge({ lang }) {
  const l = languageLabels[lang];
  if (!l) return null;
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${l.color}`}>
      {l.flag} {l.label}
    </span>
  );
}
 
/* ── Stock badge ── */
function StockBadge({ stock }) {
  if (stock === 0)  return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-50 text-red-600 text-sm font-bold">✕ Épuisé</span>;
  if (stock <= 3)   return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-sm font-bold">⚡ Derniers exemplaires — {stock} en stock</span>;
  return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 text-green-600 text-sm font-bold">✓ En stock — {stock} exemplaires</span>;
}
 
export default function BookDetailPage({ params }) {
  const { id } = params;
  const book = books.find((b) => b.id === Number(id));
  if (!book) notFound();
 
  const cat = bookCategories.find((c) => c.id === book.category);
 
  /* Suggestions : même catégorie, pas le même livre */
  const suggestions = books
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 4);
 
  /* Commentaires locaux (state) */
  const [reviews, setReviews] = useState(book.reviews);
  const [form, setForm]       = useState({ author: '', rating: 0, comment: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]     = useState('');
 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.author.trim())  { setError('Veuillez entrer votre prénom.'); return; }
    if (form.rating === 0)    { setError('Veuillez sélectionner une note.'); return; }
    if (!form.comment.trim()) { setError('Veuillez écrire un commentaire.'); return; }
 
    const newReview = {
      id:      Date.now(),
      author:  form.author.trim(),
      rating:  form.rating,
      date:    new Date().toISOString().split('T')[0],
      comment: form.comment.trim(),
    };
    setReviews([newReview, ...reviews]);
    setForm({ author: '', rating: 0, comment: '' });
    setSubmitted(true);
    setError('');
    setTimeout(() => setSubmitted(false), 4000);
  };
 
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : book.rating;
 
  return (
    <div className="min-h-screen bg-gray-50">
 
      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b-2 border-yellow-100">
        <div className="container mx-auto px-4 py-3 flex items-center gap-2 text-sm text-brand-blue/60">
          <Link href="/" className="hover:text-brand-blue">Accueil</Link>
          <ChevronRight size={14} />
          <Link href="/books" className="hover:text-brand-blue">Livres</Link>
          <ChevronRight size={14} />
          <span className="text-brand-blue font-semibold truncate max-w-xs">{book.title}</span>
        </div>
      </div>
 
      <div className="container mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
 
          {/* ── Colonne gauche : couverture + infos rapides ── */}
          <div className="lg:col-span-1 space-y-5">
 
            {/* Couverture */}
            <div className="bg-white rounded-3xl border-2 border-yellow-100 shadow-sm p-8 flex flex-col items-center gap-4">
              <div
                className="w-40 h-52 rounded-2xl shadow-2xl flex items-center justify-center text-7xl"
                style={{ backgroundColor: book.coverColor }}
              >
                {book.cover}
              </div>
 
              {/* Rating global */}
              <div className="text-center">
                <p className="text-4xl font-black text-brand-blue">{avgRating}</p>
                <StarRating value={parseFloat(avgRating)} />
                <p className="text-gray-400 text-xs mt-1">{reviews.length} avis</p>
              </div>
 
              {/* Langues */}
              <div className="flex flex-wrap gap-2 justify-center">
                {book.language.map((l) => <LangBadge key={l} lang={l} />)}
              </div>
 
              {/* Prix */}
              <div className="w-full bg-brand-yellow/15 rounded-2xl p-4 text-center">
                <p className="text-xs text-brand-blue/60 font-semibold mb-1">Prix</p>
                <p className="text-3xl font-black text-brand-blue">
                  {book.price} <span className="text-base font-normal">DA</span>
                </p>
              </div>
 
              {/* Stock */}
              <StockBadge stock={book.stock} />
 
              {/* CTA */}
              <div className="w-full space-y-3">
                <a
                  href={`https://wa.me/213556809347?text=Bonjour%2C%20je%20souhaite%20commander%20le%20livre%20%22${encodeURIComponent(book.title)}%22%20par%20${encodeURIComponent(book.author)}.`}
                  target="_blank" rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-xl font-bold text-sm hover:bg-green-600 transition-colors shadow"
                >
                  <MessageCircle size={16} />
                  Commander via WhatsApp
                </a>
                <a
                  href="tel:0556809347"
                  className="w-full flex items-center justify-center gap-2 bg-brand-blue text-white py-3 rounded-xl font-bold text-sm hover:bg-brand-blue2 transition-colors shadow"
                >
                  <Phone size={16} />
                  05.56.80.93.47
                </a>
              </div>
            </div>
 
            {/* Fiche technique */}
            <div className="bg-white rounded-2xl border-2 border-yellow-100 shadow-sm p-5">
              <h3 className="font-extrabold text-brand-blue mb-4 flex items-center gap-2">
                <BookOpen size={16} className="text-brand-yellow" />
                Fiche du livre
              </h3>
              <div className="space-y-2.5 text-sm">
                {[
                  { label: 'Éditeur',  value: book.publisher },
                  { label: 'Année',    value: book.year },
                  { label: 'Pages',    value: `${book.pages} pages` },
                  { label: 'Catégorie', value: `${cat?.icon} ${cat?.label}` },
                  book.isbn && { label: 'ISBN', value: book.isbn },
                ].filter(Boolean).map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-yellow-50">
                    <span className="text-brand-blue/50 font-medium">{label}</span>
                    <span className="text-brand-blue font-bold text-right max-w-[55%]">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
 
          {/* ── Colonne droite : détails + reviews ── */}
          <div className="lg:col-span-2 space-y-8">
 
            {/* Retour */}
            <Link href="/books"
              className="inline-flex items-center gap-2 text-brand-blue/60 hover:text-brand-blue text-sm font-semibold transition-colors"
            >
              <ArrowLeft size={16} /> Retour aux livres
            </Link>
 
            {/* Titre & Auteur */}
            <div className="bg-white rounded-3xl border-2 border-yellow-100 shadow-sm p-7">
              {book.bestSeller && (
                <span className="inline-flex items-center gap-1 bg-brand-yellow text-brand-blue text-xs font-extrabold px-3 py-1 rounded-full mb-3">
                   Best-seller
                </span>
              )}
              <h1 className="text-3xl md:text-4xl font-black text-brand-blue leading-tight mb-2">
                {book.title}
              </h1>
              <p className="text-brand-blue2 font-bold text-lg mb-1">{book.author}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{book.authorBio}</p>
 
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {book.tags.map((tag) => (
                  <span key={tag}
                    className="text-xs bg-brand-yellow/20 text-brand-blue font-semibold px-3 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
 
            {/* Synopsis */}
            <div className="bg-white rounded-3xl border-2 border-yellow-100 shadow-sm p-7">
              <h2 className="font-extrabold text-brand-blue text-xl mb-4 flex items-center gap-2">
                📖 Synopsis
              </h2>
              <p className="text-gray-600 leading-relaxed text-base">{book.synopsis}</p>
            </div>
 
            {/* ── Avis clients ── */}
            <div className="bg-white rounded-3xl border-2 border-yellow-100 shadow-sm p-7">
              <h2 className="font-extrabold text-brand-blue text-xl mb-6 flex items-center gap-2">
                💬 Avis des lecteurs
                <span className="text-sm font-normal text-gray-400">({reviews.length} commentaires)</span>
              </h2>
 
              {reviews.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  <span className="text-4xl">💬</span>
                  <p className="mt-2">Soyez le premier à donner votre avis !</p>
                </div>
              ) : (
                <div className="space-y-4 mb-8">
                  {reviews.map((r) => (
                    <div key={r.id}
                      className="bg-yellow-50/50 rounded-2xl p-4 border border-yellow-100"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-brand-blue rounded-full flex items-center justify-center text-white font-extrabold text-sm flex-shrink-0">
                            {r.author.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-brand-blue text-sm">{r.author}</p>
                            <p className="text-gray-400 text-xs">{new Date(r.date).toLocaleDateString('fr-DZ', { year:'numeric', month:'long', day:'numeric' })}</p>
                          </div>
                        </div>
                        <StarRating value={r.rating} />
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed pl-12">{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}
 
              {/* ── Formulaire commentaire ── */}
              <div className="border-t-2 border-yellow-100 pt-6">
                <h3 className="font-extrabold text-brand-blue mb-4">✍️ Laisser un avis</h3>
 
                {submitted && (
                  <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm font-semibold mb-4">
                    ✅ Merci pour votre avis ! Il a bien été publié.
                  </div>
                )}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm font-semibold mb-4">
                    ⚠️ {error}
                  </div>
                )}
 
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-brand-blue mb-1.5">Prénom *</label>
                      <input
                        type="text"
                        value={form.author}
                        onChange={(e) => setForm({ ...form, author: e.target.value })}
                        placeholder="Votre prénom"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-brand-blue mb-1.5">Note *</label>
                      <div className="flex items-center gap-2 pt-2">
                        <StarRating
                          value={form.rating}
                          interactive
                          onChange={(v) => setForm({ ...form, rating: v })}
                        />
                        {form.rating > 0 && (
                          <span className="text-sm text-brand-blue font-bold">
                            {['', 'Mauvais', 'Passable', 'Bien', 'Très bien', 'Excellent'][form.rating]}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-blue mb-1.5">Votre commentaire *</label>
                    <textarea
                      value={form.comment}
                      onChange={(e) => setForm({ ...form, comment: e.target.value })}
                      rows={4}
                      placeholder="Partagez votre expérience de lecture avec la communauté..."
                      className="form-input resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary">
                    <Send size={16} />
                    Publier mon avis
                  </button>
                </form>
              </div>
            </div>
 
            {/* ── Suggestions ── */}
            {suggestions.length > 0 && (
              <div className="bg-white rounded-3xl border-2 border-yellow-100 shadow-sm p-7">
                <h2 className="font-extrabold text-brand-blue text-xl mb-6 flex items-center gap-2">
                  <ThumbsUp size={20} className="text-brand-yellow" />
                  Vous pourriez aussi aimer
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {suggestions.map((s) => (
                    <Link key={s.id} href={`/books/${s.id}`}
                      className="card-hover group text-center rounded-2xl border-2 border-yellow-100 overflow-hidden bg-gray-50 hover:bg-white transition-colors"
                    >
                      <div
                        className="h-24 flex items-center justify-center"
                        style={{ backgroundColor: s.coverColor + '25' }}
                      >
                        <div
                          className="w-14 h-18 rounded-lg shadow flex items-center justify-center text-3xl"
                          style={{ backgroundColor: s.coverColor, height: '4.5rem' }}
                        >
                          {s.cover}
                        </div>
                      </div>
                      <div className="p-3">
                        <p className="text-brand-blue font-bold text-xs leading-tight line-clamp-2 group-hover:text-brand-blue2 transition-colors">
                          {s.title}
                        </p>
                        <p className="text-gray-400 text-xs mt-1">{s.author.split(' ').slice(-1)[0]}</p>
                        <p className="text-brand-blue font-extrabold text-sm mt-1">{s.price} DA</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
 
          </div>
        </div>
      </div>
    </div>
  );
}