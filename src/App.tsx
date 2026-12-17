import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import VideoReveal from "./components/VideoReveal";
import Manifesto from "./components/Manifesto";
import Services from "./components/Services";
import CodeScroll from "./components/CodeScroll";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import { Process, About } from "./components/ProcessAbout";
import { VideoCTA, Contact, Footer } from "./components/Contact";
import { ScrollProgress } from "./components/shared";

export default function App() {
  return (
    <div className="min-h-screen bg-lilac-50">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <VideoReveal />
        <Manifesto />
        <Services />
        <CodeScroll />
        <Portfolio />
        <Testimonials />
        <Process />
        <About />
        <VideoCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
