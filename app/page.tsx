import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { SwipeDemo } from "./components/SwipeDemo";
import { HowItWorks } from "./components/HowItWorks";
import { GlassBox } from "./components/GlassBox";
import { Pricing } from "./components/Pricing";
import { Faq, FinalCta, Footer } from "./components/Closing";

export default function Home() {
  return (
    <>
      <a href="#demo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-hueso focus:px-3 focus:py-2">Saltar a la demo</a>
      <Nav />
      <main>
        <Hero />
        <SwipeDemo />
        <HowItWorks />
        <GlassBox />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
