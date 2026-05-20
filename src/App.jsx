import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";
import MouseGlow from "./components/MouseGlow";
import ScrollProgress from "./components/ScrollProgress";

import Background3D from "./components/Background3D";
import ParticlesBackground from "./components/ParticlesBackground";

import Services from "./sections/Services";
import Portfolio from "./sections/Portfolio";
import Contact from "./sections/Contact";

export default function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {

      setLoading(false);

    }, 2500);

    return () => clearTimeout(timer);

  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>

      {/* SCROLL BAR */}
      <ScrollProgress />

      {/* MOUSE GLOW */}
      <MouseGlow />

      {/* 3D BACKGROUND */}
      <Background3D />

      {/* PARTICLES */}
      <ParticlesBackground />

      {/* CUSTOM CURSOR */}
      <CustomCursor />

      {/* WEBSITE */}
      <main className="
        relative
        z-10
        overflow-hidden
      ">

        {/* NAVBAR */}
        <Navbar />

        {/* HERO */}
        <Hero />

        {/* SERVICES */}
        <Services />

        {/* PORTFOLIO */}
        <Portfolio />

        {/* CONTACT */}
        <Contact />

        {/* FOOTER */}
        <Footer />

      </main>

    </>
  );
}