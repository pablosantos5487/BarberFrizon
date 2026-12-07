import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Differentials from '../components/Differentials';
import Services from '../components/Services';
import About from '../components/About';
import Values from '../components/Values';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Booking from '../components/Booking';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

// Ordem da página. A passagem Sobre → Nossa essência é a transição principal do site.
export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-3 focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Differentials />
        <Services />
        <About />
        <Values />
        <Gallery />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
