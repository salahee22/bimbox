import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata = {
  title: 'Bibliothèque Harouz - BIMBOX | Livres & Papeterie à Chéraga',
  description:
    'Votre librairie de confiance à Chéraga, Alger. Livres scolaires, romans, annales BAC/BEM, articles de papeterie, jouets éducatifs et services d\'impression. Ouvert tous les jours de 08h00 à 23h30.',
  keywords:
    'librairie, livres, papeterie, Chéraga, Alger, BAC, BEM, annales, photocopie, impression, fournitures scolaires',
  openGraph: {
    title: 'Bibliothèque Harouz - BIMBOX',
    description: 'Librairie & Papeterie à Chéraga, Algérie',
    locale: 'fr_DZ',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className="antialiased bg-white">
        {/* Navigation principale */}
        <Navbar />

        {/* Contenu principal */}
        <main>{children}</main>

        {/* Pied de page */}
        <Footer />

        {/* Bouton WhatsApp flottant */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
