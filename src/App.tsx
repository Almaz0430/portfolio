import { Hero } from "./components/Hero";
import { SmoothScroll } from "./components/SmoothScroll";
import { Marquee } from "./components/sections/Marquee";
import { About } from "./components/sections/About";
import { SelectedWork } from "./components/sections/SelectedWork";
import { Experience } from "./components/sections/Experience";
import { AIWorkflow } from "./components/sections/AIWorkflow";
import { TechStack } from "./components/sections/TechStack";
import { Education } from "./components/sections/Education";
import { Contact } from "./components/sections/Contact";

function App() {
  return (
    <>
      <SmoothScroll />
      <main className="relative w-full bg-ink text-bone">
        <Hero />
        <Marquee />
        <About />
        <SelectedWork />
        <Experience />
        <AIWorkflow />
        <TechStack />
        <Education />
        <Contact />
      </main>
    </>
  );
}

export default App;
