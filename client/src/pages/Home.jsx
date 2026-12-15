import { lazy, Suspense } from "react";
import Hero from "../components/home/Hero.jsx";
import MarqueeStrip from "../components/home/MarqueeStrip.jsx";
import AboutIntro from "../components/home/AboutIntro.jsx";
import ServicesGrid from "../components/home/ServicesGrid.jsx";
import ProcessList from "../components/home/ProcessList.jsx";
import CTASection from "../components/home/CTASection.jsx";

const ParticleSphere = lazy(() => import("../components/three/ParticleSphere.jsx"));

export default function Home() {
  return (
    <div className="home-page">
      <div className="particle-fallback" aria-hidden="true" />
      <Suspense fallback={null}>
        <ParticleSphere />
      </Suspense>
      <Hero />
      <MarqueeStrip />
      <AboutIntro />
      <ServicesGrid />
      <ProcessList />
      <CTASection />
    </div>
  );
}
