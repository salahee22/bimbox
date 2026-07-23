import Link from 'next/link';
import { Star, ArrowRight, BookOpen } from 'lucide-react';
import { books, bookCategories, languageLabels } from '@/data/books';
 
/* Best-sellers + populaires pour la home */
const featured = books.filter((b) => b.bestSeller).slice(0, 8);
 
function MiniStar({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map((s) => (
        <Star key={s} size={10}
          className={s <= Math.round(rating) ? 'fill-brand-yellow text-brand-yellow' : 'text-gray-200'}
        />
      ))}
    </div>
  );
}
 
export default function BooksSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
 
        {/* ── En-tête ── */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-yellow/20 text-brand-blue font-bold text-sm tracking-widest uppercase rounded-full px-4 py-2 mb-3">
            📚 Notre Librairie
          </div>
          <h2 className="section-title">Les Livres — كتب</h2>
          <p className="section-subtitle">
            Romans, histoire, religion, contes pour enfants, préparation BAC/BEM
            — en français, arabe et anglais.
          </p>
 
          {/* Badges catégories rapides */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {bookCategories.filter((c) => c.id !== 'all').map((cat) => (
              <Link
                key={cat.id}
                href={`/books?category=${cat.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-brand-blue/10 text-brand-blue text-xs font-bold hover:bg-brand-yellow hover:border-brand-yellow transition-all duration-200"
              >
                {cat.icon} {cat.label}
              </Link>
            ))}
          </div>
        </div>
 
        {/* ── Grille livres best-sellers ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5 mb-12">
          {featured.map((book) => {
            const isLow = book.stock > 0 && book.stock <= 3;
            const isOut = book.stock === 0;
 
            return (
              <Link
                key={book.id}
                href={`/books/${book.id}`}
                className="card-hover group bg-white rounded-2xl border-2 border-yellow-100 shadow-sm overflow-hidden flex flex-col relative"
              >
                {/* Couverture */}
                <div
                  className="h-40 flex items-center justify-center relative"
                  style={{ backgroundColor: book.coverColor + '18' }}
                >
                  <span className="absolute top-2 left-2 bg-brand-yellow text-brand-blue text-xs font-extrabold px-2 py-0.5 rounded-full">
                     Best-seller
                  </span>
                  {isLow && !isOut && (
                    <span className="absolute top-2 right-2 bg-orange-400 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                      Derniers
                    </span>
                  )}
                  <div
                    className="w-20 h-28 rounded-lg shadow-lg flex items-center justify-center text-4xl"
                    style={{ backgroundColor: book.coverColor }}
                  >
                    {book.cover}
                  </div>
                </div>
 
                {/* Infos */}
                <div className="p-3 flex flex-col gap-1.5 flex-1">
                  {/* Langues */}
                  <div className="flex gap-1 flex-wrap">
                    {book.language.map((l) => (
                      <span key={l} className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${languageLabels[l]?.color}`}>
                        {languageLabels[l]?.flag}
                      </span>
                    ))}
                  </div>
 
                  <h3 className="font-extrabold text-brand-blue text-xs leading-tight line-clamp-2 group-hover:text-brand-blue2 transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-blue-400 text-xs font-semibold truncate">{book.author}</p>
 
                  <div className="flex items-center gap-1">
                    <MiniStar rating={book.rating} />
                    <span className="text-xs text-gray-400">({book.reviewCount})</span>
                  </div>
 
                  <div className="flex items-center justify-between mt-auto pt-2 border-t border-yellow-50">
                    <span className="text-brand-blue font-extrabold">
                      {book.price} <span className="text-xs font-normal text-gray-400">DA</span>
                    </span>
                    <span className={`text-xs font-bold ${isOut ? 'text-red-500' : isLow ? 'text-orange-500' : 'text-green-600'}`}>
                      {isOut ? '✕' : `✓ ${book.stock}`}
                    </span>
                  </div>
                </div>
 
                {/* Barre jaune hover */}
                <div className="h-1 bg-brand-yellow w-0 group-hover:w-full transition-all duration-500" />
              </Link>
            );
          })}
        </div>
 
        {/* ── CTA Voir tout ── */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-brand-yellow/20 via-yellow-50 to-brand-yellow/20 rounded-3xl p-8 max-w-2xl mx-auto border-2 border-brand-yellow/30">
            <BookOpen size={40} className="text-brand-blue mx-auto mb-3" />
            <h3 className="text-xl font-extrabold text-brand-blue mb-2">
              Plus de 2000 références disponibles
            </h3>
            <p className="text-brand-blue/60 text-sm mb-5">
              Romans · Histoire · Religion · Enfants · BAC/BEM · Dictionnaires · Encyclopédies
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/books" className="btn-primary">
                <BookOpen size={18} />
                Voir tous les livres
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/213556809347?text=Bonjour%2C%20je%20cherche%20un%20livre%20specific."
                target="_blank" rel="noopener noreferrer"
                className="btn-yellow"
              >
                💬 Demander un titre
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}