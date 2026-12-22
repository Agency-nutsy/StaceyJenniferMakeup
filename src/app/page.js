import Hero from '@/components/Hero';
import BrandStrip from '@/components/BrandStrip';
import About from '@/components/About';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import InstagramFeed from '@/components/InstagramFeed';

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <About />
      <Services />
      <Testimonials />
      <InstagramFeed />
    </>
  );
}
