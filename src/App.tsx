import { Hero } from "./components/Hero";
import { SmoothScroll } from "./components/SmoothScroll";
import { Marquee } from "./components/sections/Marquee";
import { About } from "./components/sections/About";
import { SelectedWork } from "./components/sections/SelectedWork";
import { Experience } from "./components/sections/Experience";
import { AIWorkflow } from "./components/sections/AIWorkflow";
import { Education } from "./components/sections/Education";
import { Contact } from "./components/sections/Contact";
import { PixelLiquidBg } from "./components/unlumen-ui/pixel-liquid-bg";

const LIQUID_PALETTE = ["#0B0B0F", "#101A35", "#164A88", "#4FA9FF"];

function App() {
  return (
    <>
      <SmoothScroll />
      <PixelLiquidBg
        aria-hidden="true"
        darkPalette={LIQUID_PALETTE}
        pixelSize={14}
        resolution={0.65}
        autoDemo={false}
        cursorOnly
        className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
      />
      <main className="relative z-10 w-full bg-transparent text-bone">
        <Hero />
        <Marquee />
        <About />
        <SelectedWork />
        <Experience />
        <AIWorkflow />
        <Education />
        <Contact />
      </main>
    </>
  );
}

export default App;
