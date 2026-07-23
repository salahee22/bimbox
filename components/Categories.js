import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data/products';

export default function Categories() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">

        {/* En-tête */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-yellow/20 text-brand-blue font-bold text-sm tracking-widest uppercase rounded-full px-4 py-2 mb-3">
             Ce que nous proposons
          </div>
          <h2 className="section-title">Nos Catégories</h2>
          <p className="section-subtitle">
            Un large choix de produits pour tous vos besoins — scolaires, culturels ou professionnels.
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/catalog?category=${cat.id}`}
              className="card-hover group rounded-3xl border-3 overflow-hidden shadow-sm relative"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Header coloré avec fond jaune */}
              <div className="bg-brand-yellow p-6 flex items-center gap-3">
                <span className="text-5xl">{cat.icon}</span>
                <div>
                  <h3 className="font-extrabold text-brand-blue text-lg leading-tight">{cat.name}</h3>
                  <p className="text-brand-blue/60 text-sm font-medium arabic">{cat.nameAr}</p>
                </div>
              </div>

              {/* Contenu */}
              <div className="bg-white p-5 border-t-4 border-brand-blue">
                <p className="text-blue-500 text-sm mb-4 leading-relaxed">{cat.description}</p>
                <ul className="space-y-1.5">
                  {cat.subcategories.slice(0, 4).map((sub) => (
                    <li key={sub} className="text-brand-blue/70 text-xs flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow flex-shrink-0" />
                      {sub}
                    </li>
                  ))}
                  {cat.subcategories.length > 4 && (
                    <li className="text-blue-300 text-xs">+{cat.subcategories.length - 4} autres...</li>
                  )}
                </ul>
                <div className="flex items-center gap-1 text-sm font-bold text-brand-blue mt-4">
                  Voir tout
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}