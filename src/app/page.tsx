"use client";
import Navbar from "@/components/ui/Navbar";
import HeroSection from "@/components/ui/HeroSection";
import ComponentSection from "@/components/ui/ComponentSection";
import { CustomBuildsSection, WhyChooseUsSection, CTASection } from "@/components/ui/AdditionalSections";
import Footer from "@/components/ui/Footer";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/components/canvas/Scene"), { ssr: false });

export default function Home() {
  return (
    <main>
      <Navbar />
      
      {/* 3D Canvas Fixed Background */}
      <Scene />

      {/* Foreground Content */}
      <div style={{ position: "relative", zIndex: 10 }}>
        <HeroSection />

        <div id="components">
          <ComponentSection id="gpu" title="GPU" description="The graphics card is the heart of gaming performance, responsible for rendering stunning visuals and delivering smooth frame rates." align="left" buttonLink="/components/gpu" />
          <ComponentSection id="cpu" title="CPU" description="The central processing unit provides the computational power necessary to handle game logic and complex physics." align="right" buttonLink="/components/cpu" />
          <ComponentSection id="motherboard" title="Motherboard" description="The backbone of your PC, connecting all components and ensuring stable, fast communication." align="left" buttonLink="/components/motherboard" />
          <ComponentSection id="ram" title="RAM" description="High-speed memory to quickly load game assets and multitask seamlessly without stuttering." align="right" buttonLink="/components/ram" />
          <ComponentSection id="storage" title="Storage" description="Lightning-fast NVMe SSDs to reduce load times to mere seconds and keep you in the action." align="left" buttonLink="/components/storage" />
          <ComponentSection id="psu" title="Power Supply" description="Reliable and efficient power delivery to handle even the most demanding high-end hardware." align="right" buttonLink="/components/psu" />
          <ComponentSection id="cooling" title="Cooling System" description="Advanced liquid or air cooling to maintain optimal temperatures during intense gaming sessions." align="left" buttonLink="/components/cooling" />
          <ComponentSection id="case" title="PC Case" description="Premium chassis showing off your components with superb airflow and stunning RGB lighting." align="right" buttonLink="/components/case" />
        </div>

        <CustomBuildsSection />
        <WhyChooseUsSection />
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}
