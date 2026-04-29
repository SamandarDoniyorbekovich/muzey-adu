import { useEffect } from 'react';
import Hero from './features/hero/Hero';
import About from './features/about/AboutSection';
import Stats from './features/about/StatsSection';
import Taqdirlar from './features/about/TaqdirlarSection';
import Book from './features/about/BookSection';
import Director from './features/about/DirectorSection';
import Gallery from './features/about/GallerySection';
import Timeline from './features/about/TimelineSection';
import Visit from './features/about/VisitSection';
import TopBar from './components/layout/TopBar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
// Halls intentionally not imported (removed from main render as requested)

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-paper min-h-screen selection:bg-oxblood selection:text-paper">
      <TopBar />
      <Navbar />
      <Hero />
      <About />
      <Stats />
      {/* Halls section removed as per instruction */}
      <Taqdirlar />
      <Book />
      <Director />
      <Gallery />
      <Timeline />
      <Visit />
      <Footer />
    </main>
  );
}

export default App;