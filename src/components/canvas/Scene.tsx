"use client";
import React, { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Stars, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import PCModel from "./PCModel";

export default function Scene() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      ref={containerRef}
      style={{ 
        position: "fixed", 
        top: 0, 
        left: 0, 
        width: "100vw", 
        height: "100vh", 
        zIndex: 1,
        pointerEvents: "none"
      }}
    >
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <color attach="background" args={["#030305"]} />
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <Environment preset="studio" environmentIntensity={1.2} />
          <spotLight position={[10, 10, 10]} angle={0.25} penumbra={1} intensity={5} castShadow shadow-mapSize={[1024, 1024]} />
          <pointLight position={[-10, -10, -10]} intensity={1} />

          <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

          <PCModel />
          
          <ContactShadows position={[0, -2.6, 0]} opacity={0.7} scale={15} blur={2.5} far={4.5} />
          
          <EffectComposer>
            <Bloom intensity={1.2} luminanceThreshold={0.5} luminanceSmoothing={0.9} />
          </EffectComposer>

        </Suspense>
      </Canvas>
    </div>
  );
}
