// src/App.tsx
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import naomiImage from "./assets/zakora.JPG";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Project";
import Contact from "./components/Contants";
import Footer from "./components/Fotter";

const App: React.FC = () => {
  return (
    <div className="min-h-screen  scroll-smooth ">
      <Navbar />
      <div className="pt-[70px]">
        {" "}
        <Hero
          name="Naomi Soyinka"
          title="Full-Stack Developer (Backend & Product Focus)."
          description="I am a Full-Stack Developer with a passion for building efficient APIs and well-structured solutions using Node.js and MongoDB. I use my Product Design knowledge to optimize systems for performance and a better developer experience."
          image={naomiImage}
        />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;
