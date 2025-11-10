import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import EducationAchievements from "./components/EducationAchievements";

export default function App() {
  return (
    <div className="bg-pastel-light text-text font-sans">
      <Navbar />
      <Hero />
      <About />
      <EducationAchievements/>
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
