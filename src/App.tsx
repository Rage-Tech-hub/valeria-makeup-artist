import { useEffect, useState } from "react";
import Nav, { MobileBar } from "./components/Nav";
import Hero from "./components/Hero";
import { DateCheck, InlineCTA, PainSolution, Portfolio, Services } from "./components/Sections1";
import { FAQ, FinalCTA, Footer, Proof, Risk, Steps, WhyMe } from "./components/Sections2";
import StrategyDrawer from "./components/StrategyDrawer";
import { initScrollDepth } from "./lib/track";

export default function App() {
  const [drawer, setDrawer] = useState(false);

  useEffect(() => initScrollDepth(), []);

  return (
    <div className="min-h-screen bg-espresso">
      <a
        href="#date-check"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-[0.75rem] focus:uppercase focus:tracking-[0.16em] focus:text-espresso"
      >
        Skip to the date check
      </a>

      <Nav />

      <main>
        <Hero />
        <DateCheck />
        <PainSolution />
        <Services />
        <Portfolio />
        <div className="px-4 py-16 sm:px-6">
          <InlineCTA
            label="Not sure which service fits your day?"
            sub="Tell me the date and the venue — I will tell you what I would suggest, and what it would cost."
          />
        </div>
        <WhyMe />
        <Steps />
        <Proof />
        <Risk />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer onStrategy={() => setDrawer(true)} />
      <MobileBar />
      <StrategyDrawer open={drawer} onOpen={() => setDrawer(true)} onClose={() => setDrawer(false)} />
    </div>
  );
}