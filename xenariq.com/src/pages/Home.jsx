import { useState, useCallback } from 'react';
import CustomCursor from '../components/xenariq/CustomCursor';
import Preloader from '../components/xenariq/Preloader';
import Navbar from '../components/xenariq/Navbar';
import Hero from '../components/xenariq/Hero';
import Marquee from '../components/xenariq/Marquee';
import About from '../components/xenariq/About';
import Services from '../components/xenariq/Services';
import StatsSection from '../components/xenariq/Stats';
import Projects from '../components/xenariq/Projects';
import Process from '../components/xenariq/Process';
import Testimonials from '../components/xenariq/Testimonials';
import CTASection from '../components/xenariq/CTASection';
import Footer from '../components/xenariq/Footer';

const orbImage = 'https://media.base44.com/images/public/6a1d3e98e561333cec608133/9337ea62a_generated_69f2b28b.png';
const founderImage = 'https://media.base44.com/images/public/6a1d3e98e561333cec608133/bd541dbfe_generated_0cf1aff9.png';
const projectImages = [
  'https://media.base44.com/images/public/6a1d3e98e561333cec608133/2b57f41be_generated_3a270d68.png',
  'https://media.base44.com/images/public/6a1d3e98e561333cec608133/eb98ca7aa_generated_bbd31bd4.png',
  'https://media.base44.com/images/public/6a1d3e98e561333cec608133/aecd364e9_generated_7d38d4a2.png',
  'https://media.base44.com/images/public/6a1d3e98e561333cec608133/f07276d6b_generated_8fa30900.png',
];

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const onPreloaderComplete = useCallback(() => setLoaded(true), []);

  return (
    <div className="film-grain" style={{ backgroundColor: '#080808', cursor: 'none' }}>
      <CustomCursor />
      {!loaded && <Preloader onComplete={onPreloaderComplete} />}
      <Navbar />
      <Hero orbImage={orbImage} />
      <Marquee />
      <About founderImage={founderImage} />
      <Services />
      <StatsSection />
      <Projects images={projectImages} />
      <Process />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}