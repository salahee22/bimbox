'use client';
 
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Clock } from 'lucide-react';
 
const navLinks = [
  { href: '/',        label: 'Accueil' },
  { href: '/books',   label: '📚 Livres' },
  { href: '/catalog', label: 'Catalogue' },
  { href: '/services',label: 'Services' },
  { href: '/about',   label: 'À propos' },
  { href: '/contact', label: 'Contact' },
];
 
export default function Navbar() {
  const [isOpen,   setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
 
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
 
  useEffect(() => { setIsOpen(false); }, [pathname]);
 
  return (
    <>
      {/* ── Barre supérieure jaune ── */}
      <div className="bg-brand-yellow text-brand-blue text-sm py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6 font-semibold">
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              Ouvert 7j/7 · 08h00 – 23h30
            </span>
            <span className="flex items-center gap-1.5">
              <Phone size={14} />
              05.56.80.93.47
            </span>
          </div>
          <span className="arabic text-base font-bold">مكتبة هاروز - بيمبوكس</span>
        </div>
      </div>
 
      {/* ── Navbar principale ── */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg border-b-4 border-brand-yellow'
                 : 'bg-white/97 backdrop-blur-md shadow-sm border-b-4 border-brand-yellow'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-18 py-2">
 
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-4 border-brand-yellow shadow-md group-hover:shadow-lg transition-shadow">
                <Image
                  src="/logobimbox.jpeg"
                  alt="Logo Bibliothèque Harouz BIMBOX"
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div className="leading-tight">
                <p className="font-extrabold text-brand-blue text-base leading-none">Bibliothèque Herrouz</p>
                <p className="text-brand-yellow font-black text-xs tracking-widest mt-0.5">
                   BIMBOX
                </p>
                <p className="text-brand-blue/60 text-xs">Bureautique · Info · Articles Scolaires</p>
              </div>
            </Link>
 
            {/* Liens desktop */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link pb-1 text-sm ${
                    pathname === link.href ? 'text-brand-yellow after:w-full' : ''
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
 
            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:0556809347"
                className="flex items-center gap-2 bg-brand-yellow text-brand-blue text-sm font-extrabold px-5 py-2.5 rounded-full transition-all duration-200 shadow hover:shadow-md hover:scale-105"
              >
                <Phone size={14} />
                Appeler
              </a>
            </div>
 
            {/* Menu mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-brand-blue hover:bg-yellow-50 transition-colors"
              aria-label="Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
 
        {/* Menu mobile */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-white border-t-2 border-brand-yellow px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-3 rounded-xl font-bold transition-colors text-sm ${
                  pathname === link.href
                    ? 'bg-brand-yellow text-brand-blue'
                    : 'text-brand-blue hover:bg-yellow-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:0556809347"
              className="mt-2 flex items-center justify-center gap-2 bg-brand-yellow text-brand-blue py-3 rounded-xl font-extrabold"
            >
              <Phone size={16} /> 05.56.80.93.47
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}