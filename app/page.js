import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import BooksSection from '@/components/BooksSection';
import FeaturedProducts from '@/components/FeaturedProducts';
import ServicesPreview from '@/components/ServicesPreview';
import InfoSection from '@/components/InfoSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      {/* Section Livres dédiée */}
      <BooksSection />
      <FeaturedProducts />
      <ServicesPreview />
      <InfoSection />
    </>
  );
}