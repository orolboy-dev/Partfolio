import React from "react";
import { LanguageProvider } from "./context/LanguageContext";
import { BackgroundEffects } from "./components/effects/BackgroundEffects";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Projects } from "./components/sections/Projects";
import { Certificates } from "./components/sections/Certificates";
import { Contact } from "./components/sections/Contact";

export function App() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#101713] text-[#F2F7F4] selection:bg-[#CCFF6E]/25 selection:text-[#CCFF6E]">
        <BackgroundEffects />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;