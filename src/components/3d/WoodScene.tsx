"use client";

import { useRef, useEffect, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Sphere, RoundedBox, Float } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

const mousePos = { x: 0, y: 0 };

function WoodSlab() {
  const meshRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    targetRotation.current.x += (mousePos.y * 0.4 - targetRotation.current.x) * 0.05;
    targetRotation.current.y += (mousePos.x * 0.5 - targetRotation.current.y) * 0.05;
    meshRef.current.rotation.x = targetRotation.current.x;
    meshRef.current.rotation.y = targetRotation.current.y + t * 0.08;
    meshRef.current.position.y = Math.sin(t * 0.6) * 0.12;
  });

  return (
    <group ref={meshRef}>
      <RoundedBox args={[2.8, 0.28, 1.8]} radius={0.06} smoothness={6}>
        <meshPhysicalMaterial
          color="#7C4F2A"
          roughness={0.18}
          metalness={0.0}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
          reflectivity={0.9}
          envMapIntensity={2.2}
        />
      </RoundedBox>

      {[
        { inner: 0.3, outer: 0.36, color: "#5C3218", opacity: 0.5 },
        { inner: 0.6, outer: 0.66, color: "#5C3218", opacity: 0.35 },
        { inner: 0.9, outer: 0.96, color: "#4A2910", opacity: 0.25 },
      ].map(({ inner, outer, color, opacity }) => (
        <mesh key={inner} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.145, 0]}>
          <ringGeometry args={[inner, outer, 64]} />
          <meshStandardMaterial color={color} roughness={0.9} transparent opacity={opacity} />
        </mesh>
      ))}

      <Sphere args={[0.09, 32, 32]} position={[1.5, 0.5, 0.4]}>
        <meshPhysicalMaterial color="#D97706" roughness={0.05} metalness={0.4} clearcoat={1} envMapIntensity={3} />
      </Sphere>
      <Sphere args={[0.05, 32, 32]} position={[-1.4, -0.4, 0.6]}>
        <meshPhysicalMaterial color="#F59E0B" roughness={0.05} metalness={0.3} clearcoat={1} envMapIntensity={3} />
      </Sphere>
      <Sphere args={[0.07, 32, 32]} position={[0.8, -0.6, 0.9]}>
        <meshPhysicalMaterial color="#92400E" roughness={0.1} metalness={0.2} clearcoat={0.8} envMapIntensity={2} />
      </Sphere>
    </group>
  );
}

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <spotLight position={[4, 5, 2]} intensity={80} color="#F59E0B" angle={0.35} penumbra={0.8} castShadow />
      <pointLight position={[-4, 2, -2]} intensity={12} color="#1E3A5F" />
      <pointLight position={[0, -3, 1]} intensity={8} color="#D97706" />
      <spotLight position={[-2, 3, -4]} intensity={30} color="#FDE68A" angle={0.5} penumbra={1} />
    </>
  );
}

function WoodLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-amber-500/30 border-t-amber-500 animate-spin" />
        <span className="text-xs text-zinc-600 tracking-widest uppercase">Chargement</span>
      </div>
    </div>
  );
}

export function WoodScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePos.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative w-full h-full min-h-[400px] lg:min-h-0"
    >
      {/* Ambient amber bloom behind scene */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 55%, rgba(217,119,6,0.14) 0%, transparent 70%)",
          filter: "blur(32px)",
        }}
      />

      {/* Seamless radial fade — blends 3D scene edges into the dark background */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: "radial-gradient(ellipse 78% 75% at 52% 52%, transparent 38%, rgba(5,5,5,0.55) 62%, rgba(5,5,5,0.92) 80%, #050505 100%)",
        }}
      />

      <Suspense fallback={<WoodLoader />}>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 1.2, 4.5], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ background: "transparent", overflow: "visible" }}
        >
          <SceneLighting />
          <Environment preset="studio" environmentIntensity={0.8} />
          <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
            <WoodSlab />
          </Float>
        </Canvas>
      </Suspense>
    </motion.div>
  );
}
