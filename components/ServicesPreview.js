import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/products';

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-yellow/20 text-brand-blue font-bold text-sm tracking-widest uppercase rounded-full px-4 py-2 mb-3">
            🖨️ Impression & Copie
          </div>
          <h2 className="section-title">Nos Services</h2>
          <p className="section-subtitle">
            Photocopie, impression, reliure et scan — rapide et abordable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.id}
              className="card-hover rounded-3xl overflow-hidden border-2 border-yellow-200 shadow-sm group"
            >
              {/* Header bleu marine — identique pour toutes les cartes */}
              <div className="bg-brand-blue p-6 text-white relative overflow-hidden">
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-brand-yellow/20 rounded-full" />
                <span className="text-4xl relative z-10">{service.icon}</span>
                <h3 className="font-extrabold text-xl mt-3 relative z-10">{service.name}</h3>
                <p className="text-white/60 arabic text-base relative z-10">{service.nameAr}</p>
              </div>

              {/* Tarifs */}
              <div className="bg-white p-5">
                <p className="text-blue-400 text-xs mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2.5">
                  {service.items.slice(0, 3).map((item) => (
                    <li key={item.label} className="flex justify-between items-center text-sm">
                      <span className="text-brand-blue/70">{item.label}</span>
                      <span className="font-extrabold text-brand-blue bg-brand-yellow/20 px-2 py-0.5 rounded-full text-xs">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

          
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/services" className="btn-primary">
            Voir tous les tarifs
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
