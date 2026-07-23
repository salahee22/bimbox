import Link from 'next/link';
import { ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { products, categories } from '@/data/products';

const featured = products.filter((p) => p.badge).slice(0, 8);

export default function FeaturedProducts() {
  return (
    <section className="py-20 dot-pattern" style={{ background: '#FFFBEB' }}>
      <div className="container mx-auto px-4">

        {/* En-tête */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue font-bold text-sm tracking-widest uppercase rounded-full px-4 py-2 mb-3">
             Sélection du moment
          </div>
          <h2 className="section-title">Produits Populaires</h2>
          <p className="section-subtitle">Nos articles les plus demandés.</p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featured.map((product) => {
            const cat = categories.find((c) => c.id === product.category);
            return (
              <div key={product.id}
                className="card-hover bg-white rounded-2xl shadow-sm border-2 border-yellow-100 relative overflow-hidden group"
              >
                {product.badge && <span className="badge">{product.badge}</span>}

                {/* Icône avec fond jaune */}
                <div className="bg-brand-yellow/20 p-6 flex items-center justify-center border-b-2 border-yellow-200">
                  <span className="text-5xl">{cat?.icon}</span>
                </div>

                <div className="p-4">
                  <p className="text-xs font-bold text-brand-blue/50 mb-1 uppercase tracking-wide">
                    {product.subcategory}
                  </p>
                  <h3 className="font-bold text-brand-blue text-sm leading-tight">{product.name}</h3>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-brand-blue font-extrabold text-lg">
                      {product.price} <span className="text-xs font-normal text-gray-400">DA</span>
                    </span>
                    <span className="flex items-center gap-1 text-green-600 text-xs font-semibold">
                      <Tag size={11} /> En stock
                    </span>
                  </div>
                </div>

                {/* Barre décorative jaune en bas */}
                <div className="h-1 bg-brand-yellow w-0 group-hover:w-full transition-all duration-500" />
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/catalog" className="btn-primary">
            <ShoppingBag size={18} />
            Voir tout le catalogue
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}