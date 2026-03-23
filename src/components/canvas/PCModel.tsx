"use client";
import React, { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PCModel() {
  const groupRef = useRef<THREE.Group>(null);
  const floatGroupRef = useRef<THREE.Group>(null);
  const fanRef = useRef<THREE.Group>(null);
  const scrollProgress = useRef(0);
  const rgbColor = useRef<THREE.Color>(new THREE.Color());


  const caseRef = useRef<THREE.Mesh>(null);
  const motherBoardRef = useRef<THREE.Mesh>(null);
  const cpuRef = useRef<THREE.Mesh>(null);
  const coolerRef = useRef<THREE.Group>(null);
  const gpuRef = useRef<THREE.Mesh>(null);
  const ramRef = useRef<THREE.Group>(null);
  const storageRef = useRef<THREE.Mesh>(null);
  const psuRef = useRef<THREE.Mesh>(null);



  const textures = useTexture({
    motherboard: "/textures/motherboard.png",
    cpu: "/textures/cpu.png",
    gpu: "/textures/gpu.png",
    ram: "/textures/ram.png",
    storage: "/textures/storage.png",
    psu: "/textures/psu.png",
    cooler: "/textures/cooler.png",
    case: "/textures/pc_case.png",
  });

  useEffect(() => {
    const gpu = gpuRef.current;
    const cpu = cpuRef.current;
    const motherBoard = motherBoardRef.current;
    const ram = ramRef.current;
    const storage = storageRef.current;
    const psu = psuRef.current;
    const cooler = coolerRef.current;
    const pcCase = caseRef.current;
    const mainGroup = groupRef.current;

    if (!gpu || !cpu || !motherBoard || !ram || !storage || !psu || !cooler || !pcCase || !mainGroup) {
      return;
    }

    try {

      const ctx = gsap.context(() => {
        const componentEl = document.getElementById("components");
        if (!componentEl) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: componentEl,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1,
            onUpdate: (self) => {
              scrollProgress.current = self.progress;
            }
          }
        });


        tl.to(gpu.position, { x: 2.5, y: -0.5, z: 2, duration: 1 }, 0);
        tl.to(gpu.rotation, { y: Math.PI / 2, duration: 1 }, 0);

        tl.to(cpu.position, { x: 2, y: 2, z: 2, duration: 1 }, 1);
        tl.to(cpu.rotation, { y: Math.PI / 2, duration: 1 }, 1);
        tl.to(cpu.scale, { x: 2, y: 2, z: 2, duration: 1 }, 1);

        tl.to(motherBoard.position, { x: 0, y: 0, z: -1, duration: 1 }, 2);
        tl.to(motherBoard.rotation, { y: Math.PI / 2, duration: 1 }, 2);

        tl.to(ram.position, { x: -2.5, y: 0.5, z: 2, duration: 1 }, 3);
        tl.to(ram.rotation, { y: Math.PI / 6, duration: 1 }, 3);
        tl.to(ram.scale, { x: 1.5, y: 1.5, z: 1.5, duration: 1 }, 3);

        tl.to(storage.position, { x: -2, y: -2, z: 2, duration: 1 }, 4);
        tl.to(storage.rotation, { y: Math.PI / 2, duration: 1 }, 4);
        tl.to(storage.scale, { x: 3, y: 3, z: 3, duration: 1 }, 4);

        tl.to(psu.position, { x: 0, y: -1.5, z: 1.5, duration: 1 }, 5);
        tl.to(psu.rotation, { x: Math.PI / 8, y: Math.PI / 6, duration: 1 }, 5);

        tl.to(cooler.position, { x: -1.5, y: 1.5, z: 1.5, duration: 1 }, 6);
        tl.to(cooler.rotation, { y: Math.PI / 2, duration: 1 }, 6);

        tl.to(pcCase.material, { opacity: 0.1, duration: 1 }, 7);

        tl.to(mainGroup.rotation, {
          x: 0.1,
          y: -Math.PI / 12,
          z: 0,
          duration: 8
        }, 0);

      });

      return () => ctx.revert();
    } catch (e) {
      console.error("GSAP Initialization failed in PCModel", e);
    }
  }, []);

  useFrame((state, delta) => {
    const hue = (state.clock.elapsedTime * 0.2) % 1;
    rgbColor.current.setHSL(hue, 1, 0.5);

    if (fanRef.current) {
      fanRef.current.rotation.z -= delta * 5;
    }

    if (floatGroupRef.current) {
      floatGroupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;


      if (scrollProgress.current === 0) {
        floatGroupRef.current.rotation.y += delta * 0.15;
      } else {

        const targetRot = Math.round(floatGroupRef.current.rotation.y / (Math.PI * 2)) * Math.PI * 2;
        floatGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          floatGroupRef.current.rotation.y,
          targetRot,
          0.05
        );
      }
    }
  });

  const caseMaterials = React.useMemo(() => {
    if (textures.case) {
      textures.case.wrapS = THREE.RepeatWrapping;
      textures.case.wrapT = THREE.RepeatWrapping;
      textures.case.repeat.set(1.5, 1.5);
    }

    const glass = new THREE.MeshPhysicalMaterial({
      color: "#050505",
      transparent: true,
      opacity: 0.15,
      roughness: 0.05,
      metalness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      transmission: 0.95,
      ior: 1.5,
      thickness: 0.2,
      envMapIntensity: 2.0
    });

    const metal = new THREE.MeshStandardMaterial({
      map: textures.case,
      metalness: 0.85,
      roughness: 0.25,
      color: "#999",
      transparent: true,
      opacity: 1,
      envMapIntensity: 1.5
    });

    return [glass, metal, metal, metal, glass, metal];
  }, [textures.case]);

  return (
    <group ref={floatGroupRef}>
      <group ref={groupRef} position={[0, 0, 0]} rotation={[0.05, -Math.PI / 2 + 0.15, 0]}>
        <mesh ref={caseRef} position={[0, 0, 0]} material={caseMaterials}>
          <boxGeometry args={[3.2, 5.2, 5.2]} />
        </mesh>

        <pointLight position={[-1, 0, 0]} color={rgbColor.current} intensity={2} distance={5} decay={2} />

        <mesh ref={motherBoardRef} position={[-1.4, 0, 0]}>
          <boxGeometry args={[0.1, 4, 3.5]} />
          <meshStandardMaterial map={textures.motherboard} metalness={0.8} roughness={0.4} envMapIntensity={1.2} />
          <mesh position={[0.06, 0, -1.7]}>
            <boxGeometry args={[0.05, 3.8, 0.05]} />
            <meshStandardMaterial color="#fff" emissive={rgbColor.current} emissiveIntensity={2.5} toneMapped={false} />
          </mesh>
        </mesh>
        <mesh ref={cpuRef} position={[-1.3, 1, -0.5]}>
          <boxGeometry args={[0.2, 0.6, 0.6]} />
          <meshStandardMaterial map={textures.cpu} metalness={0.9} roughness={0.2} envMapIntensity={1.2} />
        </mesh>

        <group ref={coolerRef} position={[-1.0, 1, -0.5]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.8, 0.8, 0.6, 32]} />
            <meshStandardMaterial map={textures.cooler} metalness={0.9} roughness={0.2} color="#111" envMapIntensity={1.2} />
          </mesh>

          {/* Spinning RGB Fan Ring */}
          <group ref={fanRef} rotation={[0, 0, Math.PI / 2]} position={[0.31, 0, 0]}>
            <mesh>
              <torusGeometry args={[0.7, 0.05, 16, 32]} />
              <meshStandardMaterial color="#fff" emissive={rgbColor.current} emissiveIntensity={3.5} toneMapped={false} />
            </mesh>
            <mesh>
              <boxGeometry args={[1.3, 0.02, 0.1]} />
              <meshStandardMaterial color="#111" />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]}>
              <boxGeometry args={[1.3, 0.02, 0.1]} />
              <meshStandardMaterial color="#111" />
            </mesh>
          </group>
        </group>


        <mesh ref={gpuRef} position={[-0.8, -0.5, 0]}>
          <boxGeometry args={[1.2, 0.8, 2.8]} />
          <meshStandardMaterial map={textures.gpu} metalness={0.9} roughness={0.3} envMapIntensity={1.2} />

          <mesh position={[0.61, 0, 0]}>
            <boxGeometry args={[0.02, 0.05, 2.7]} />
            <meshStandardMaterial color="#fff" emissive={rgbColor.current} emissiveIntensity={3} toneMapped={false} />
          </mesh>
        </mesh>


        <group ref={ramRef} position={[-1.2, 1, 0.5]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.3, 1, 0.1]} />
            <meshStandardMaterial map={textures.ram} metalness={0.8} roughness={0.3} envMapIntensity={1.2} />
            <mesh position={[0, 0.51, 0]}>
              <boxGeometry args={[0.3, 0.02, 0.1]} />
              <meshStandardMaterial color="#fff" emissive={rgbColor.current} emissiveIntensity={2.5} toneMapped={false} />
            </mesh>
          </mesh>
          <mesh position={[0, 0, 0.2]}>
            <boxGeometry args={[0.3, 1, 0.1]} />
            <meshStandardMaterial map={textures.ram} metalness={0.8} roughness={0.3} envMapIntensity={1.2} />
            <mesh position={[0, 0.51, 0]}>
              <boxGeometry args={[0.3, 0.02, 0.1]} />
              <meshStandardMaterial color="#fff" emissive={rgbColor.current} emissiveIntensity={2.5} toneMapped={false} />
            </mesh>
          </mesh>
        </group>

        <mesh ref={storageRef} position={[-1.35, -1.5, -0.5]}>
          <boxGeometry args={[0.05, 0.2, 0.8]} />
          <meshStandardMaterial map={textures.storage} metalness={0.8} roughness={0.4} envMapIntensity={1.2} />
        </mesh>

        <mesh ref={psuRef} position={[0, -2.0, 0]}>
          <boxGeometry args={[2.5, 0.8, 2]} />
          <meshStandardMaterial map={textures.psu} metalness={0.9} roughness={0.3} envMapIntensity={1.2} />
        </mesh>

      </group>
    </group>
  );
}
