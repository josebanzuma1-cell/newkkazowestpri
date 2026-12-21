import { useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, reducedMotion } from "./lib/gsap";

import Preloader from "./components/Preloader";
import Toaster from "./components/Toaster";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Programs from "./components/Programs";
import Gallery from "./components/Gallery";
import Admissions from "./components/Admissions";
import RegisterSection from "./components/RegisterSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import JoinModal from "./components/JoinModal";

export default function App() {
  const reduced = reducedMotion();
  const [ready, setReady] = useState(reduced);
  const [preloaderGone, setPreloaderGone] = useState(reduced);

  /* Lenis smooth scroll wired into GSAP ScrollTrigger */
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(tick);
      lenis.destroy();
      (window as unknown as { __lenis?: null }).__lenis = null;
    };
  }, [reduced]);

  return (
    <div>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-red focus:px-5 focus:py-3 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>

      {!preloaderGone && (
        <Preloader
          onDone={() => {
            setReady(true);
            window.setTimeout(() => setPreloaderGone(true), 950);
          }}
        />
      )}
      <Toaster />

      <Nav />
      <main id="main">
        <Hero ready={ready} />
        <div className="relative z-20 -rotate-[0.9deg] scale-[1.02] shadow-[0_10px_40px_rgba(11,23,42,0.45)]">
          <Marquee />
        </div>
        <About />
        <Programs />
        <Gallery />
        <Admissions />
        <RegisterSection />
        <Contact />
      </main>
      <Footer />
      <JoinModal ready={ready} />
    </div>
  );
}
