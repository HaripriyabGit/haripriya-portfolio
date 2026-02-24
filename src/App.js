import React from 'react';
import './App.css';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import ResumeCTA from './components/ResumeCTA';
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
function App() {

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
   <>
   <Navbar/>
   <Hero/>
   <About/>
  <Skills/>
   <Experience/>
   <Projects/>
   <Education/>
   <Certifications/>
   <ResumeCTA/>
   <Contact/>
   <Footer/>
   </>
  )
}

export default App;
