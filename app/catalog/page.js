'use client';

import { useState, useMemo } from 'react';
import { Search, Filter, Tag, SlidersHorizontal } from 'lucide-react';
import { products, categories } from '@/data/products';

export default function CatalogPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSubcat, setActiveSubcat] = useState('all');

  // Filtrer les produits
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.subcategory.toLowerCase().includes(search.toLowerCase());
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchSubcat = activeSubcat === 'all' || p.subcategory === activeSubcat;
      return matchSearch && matchCategory && matchSubcat;
    });
  }, [search, activeCategory, activeSubcat]);

  // Sous-catégories de la catégorie sélectionnée
  const subcats = useMemo(() => {
    if (activeCategory === 'all') return [];
    return categories.find((c) => c.id === activeCategory)?.subcategories || [];
  }, [activeCategory]);

  const handleCategoryChange = (id) => {
    setActiveCategory(id);
    setActiveSubcat('all');
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header de page */}
      <div className="hero-gradient text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Notre Catalogue</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Explorez notre large sélection de livres, fournitures et produits.
          </p>

          {/* Barre de recherche */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un produit..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-800 text-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar filtres */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-24">
              <div className="flex items-center gap-2 mb-5">
                <SlidersHorizontal size={18} className="text-blue-600" />
                <h2 className="font-bold text-gray-800">Filtrer par</h2>
              </div>

              {/* Catégories */}
              <div className="space-y-2">
                <button
                  onClick={() => handleCategoryChange('all')}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    activeCategory === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  🔍 Toutes les catégories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      activeCategory === cat.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {cat.icon} {cat.name}
                  </button>
                ))}
              </div>

              {/* Sous-catégories */}
              {subcats.length > 0 && (
                <div className="mt-5 pt-5 border-t border-gray-100">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                    Sous-catégories
                  </p>
                  <div className="space-y-1">
                    <button
                      onClick={() => setActiveSubcat('all')}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        activeSubcat === 'all'
                          ? 'bg-orange-100 text-orange-700'
                          : 'text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      Toutes
                    </button>
                    {subcats.map((sub) => (
                      <button
                        key={sub}
                        onClick={() => setActiveSubcat(sub)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                          activeSubcat === sub
                            ? 'bg-orange-100 text-orange-700'
                            : 'text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Grille produits */}
          <div className="flex-1">
            {/* Barre résultats */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600 text-sm font-semibold">
                <span className="text-blue-700 font-bold text-lg">{filtered.length}</span> produit(s) trouvé(s)
              </p>
              {(search || activeCategory !== 'all') && (
                <button
                  onClick={() => { setSearch(''); setActiveCategory('all'); setActiveSubcat('all'); }}
                  className="text-xs text-orange-600 font-semibold hover:underline flex items-center gap-1"
                >
                  <Filter size={12} /> Réinitialiser
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <span className="text-6xl">🔍</span>
                <p className="text-gray-500 mt-4 font-semibold">Aucun produit trouvé</p>
                <p className="text-gray-400 text-sm mt-1">Essayez d&apos;autres mots-clés</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((product) => {
                  const cat = categories.find((c) => c.id === product.category);
                  return (
                    <div
                      key={product.id}
                      className="card-hover bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden relative group"
                    >
                      {product.badge && (
                        <span className="badge">{product.badge}</span>
                      )}
                      <div className={`${cat?.bgColor} p-5 flex items-center justify-center`}>
                        <span className="text-4xl">{cat?.icon}</span>
                      </div>
                      <div className="p-4">
                        <p className={`text-xs font-bold ${cat?.textColor} mb-1`}>
                          {product.subcategory}
                        </p>
                        <h3 className="font-bold text-gray-800 text-sm leading-tight">{product.name}</h3>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-blue-700 font-extrabold">
                            {product.price} <span className="text-xs font-normal text-gray-400">DA</span>
                          </span>
                          <span className="flex items-center gap-1 text-green-600 text-xs font-semibold">
                            <Tag size={11} /> En stock
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
