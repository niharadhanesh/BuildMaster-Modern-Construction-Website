import Hero from '../sections/Hero';
import Stats from '../sections/Stats';
import About from '../sections/About';
import Services from '../sections/Services';
import Projects from '../sections/Projects';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <div className="page-wrapper">
      <Hero />
      <Stats />
      <About />
      <Services />
      <Projects />
      <Testimonials />
      <Contact />
    </div>
  );
}