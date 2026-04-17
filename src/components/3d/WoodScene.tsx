"use client";

import { useRef, useEffect, useState, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Sphere, RoundedBox, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Hammer } from "lucide-react";
import { cn } from "@/lib/utils";

const mousePos = { x: 0, y: 0 };

function Splinters({ pos, norm }: { pos: THREE.Vector3, norm: THREE.Vector3 }) {
  const quantity = 15 + Math.floor(Math.random() * 15);
  const particles = useMemo(() => {
    return Array.from({ length: quantity }).map(() => ({
      position: pos.clone(),
      velocity: new THREE.Vector3(
        norm.x * 3 + (Math.random() - 0.5) * 6,
        norm.y * 5 + Math.random() * 6,
        norm.z * 3 + (Math.random() - 0.5) * 6
      ),
      rotation: new THREE.Vector3(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
      rotSpeed: new THREE.Vector3((Math.random()-0.5)*15, (Math.random()-0.5)*15, (Math.random()-0.5)*15),
      scale: Math.random() * 0.02 + 0.005,
      delay: Math.random() * 0.3,
      life: 1.2
    }));
  }, [pos, norm, quantity]);

  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    particles.forEach((p, i) => {
      const mesh = groupRef.current!.children[i] as THREE.Mesh;
      if (p.delay > 0) {
        p.delay -= delta;
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      p.life -= delta;
      
      if (p.life <= 0) {
        mesh.visible = false;
        return;
      }
      
      p.velocity.y -= 15 * delta; 
      p.position.addScaledVector(p.velocity, delta);
      p.rotation.x += p.rotSpeed.x * delta;
      p.rotation.y += p.rotSpeed.y * delta;
      p.rotation.z += p.rotSpeed.z * delta;
      
      mesh.position.copy(p.position);
      mesh.rotation.setFromVector3(p.rotation);
      
      const scaleBase = Math.max(0, p.life) * p.scale;
      mesh.scale.set(scaleBase, scaleBase, scaleBase);
    });
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position} scale={p.scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial color="#DA8A45" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function AnimatedGouge({ pos, norm }: { pos: THREE.Vector3, norm: THREE.Vector3 }) {
  const { points, scales } = useMemo(() => {
    const pts = [];
    const scs = [];
    let current = pos.clone();
    
    current.addScaledVector(norm, -0.015); 
    
    const count = 30 + Math.floor(Math.random() * 60);
    const baseRadius = 0.004 + Math.random() * 0.015;
    
    let tangent = new THREE.Vector3(Math.random()-0.5, Math.random()-0.5, Math.random()-0.5);
    tangent.cross(norm).normalize();
    
    for (let i = 0; i < count; i++) {
        pts.push(current.clone());
        const thickness = baseRadius * (0.2 + 0.8 * Math.sin(Math.PI * i / count)) * (0.7 + 0.5 * Math.random());
        scs.push(thickness);
        
        current.addScaledVector(tangent, 0.01 + Math.random() * 0.015);
        
        const jitter = new THREE.Vector3(Math.random()-0.5, Math.random()-0.5, Math.random()-0.5);
        tangent.addScaledVector(jitter, 0.25).cross(norm).normalize();
    }
    return { points: pts, scales: scs };
  }, [pos, norm]);

  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const startTime = useMemo(() => Date.now(), []);

  useFrame(() => {
    if (!meshRef.current) return;
    const elapsed = (Date.now() - startTime) / 1000;
    const duration = 2.0; 
    const progress = Math.min(elapsed / duration, 1.0);
    
    const eased = 1 - Math.pow(1 - progress, 3);
    
    for (let i = 0; i < points.length; i++) {
       const sphereDelay = (i / points.length); 
       let s = 0;
       if (eased > sphereDelay) {
           const localEased = Math.min((eased - sphereDelay) * 10, 1.0); 
           s = scales[i] * localEased;
       }
       
       dummy.position.copy(points[i]);
       dummy.scale.set(s, s, s);
       dummy.updateMatrix();
       meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, points.length]}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial color="#150802" roughness={1} />
    </instancedMesh>
  );
}

function WoodSlab({ crackMode }: { crackMode: boolean }) {
  const meshRef = useRef<THREE.Group>(null);
  const [cracks, setCracks] = useState<{id: number, pos: THREE.Vector3, norm: THREE.Vector3}[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textureRef = useRef<THREE.CanvasTexture | null>(null);

  const scratchTexture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    
    // Base roughness (smooth base)
    ctx.fillStyle = "rgb(150, 150, 150)"; 
    ctx.fillRect(0, 0, 1024, 1024);
    
    // Wood grain base (long subtle horizontal streaks to match slab length)
    for (let i = 0; i < 600; i++) {
      ctx.strokeStyle = `rgba(100, 100, 100, ${Math.random() * 0.15})`;
      ctx.lineWidth = Math.random() * 4;
      ctx.beginPath();
      const y = Math.random() * 1024;
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y + (Math.random() - 0.5) * 20);
      ctx.stroke();
    }

    // Deep wear, scratches and grooves
    for (let i = 0; i < 200; i++) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${Math.random() * 0.5})`;
      ctx.lineWidth = Math.random() * 1.5;
      ctx.beginPath();
      const startX = Math.random() * 1024;
      const startY = Math.random() * 1024;
      ctx.moveTo(startX, startY);
      // Curved scratch
      ctx.quadraticCurveTo(
        startX + (Math.random() - 0.5) * 40,
        startY + (Math.random() - 0.5) * 40,
        startX + (Math.random() - 0.5) * 120,
        startY + (Math.random() - 0.5) * 120
      );
      ctx.stroke();
    }
    
    // Micro-dents
    for (let i = 0; i < 350; i++) {
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.3})`;
      ctx.beginPath();
      ctx.arc(Math.random() * 1024, Math.random() * 1024, Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    canvasRef.current = canvas;
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.anisotropy = 4;
    textureRef.current = texture;
    return texture;
  }, []);

  const handleBoxClick = (e: any) => {
    if (!crackMode) return;
    e.stopPropagation();
    if (!meshRef.current || !e.point || !e.face?.normal) return;

    // Convert world intersection point to local space of the group to stay stuck to the floating slab
    const localPos = meshRef.current.worldToLocal(e.point.clone());
    
    // R3F e.face.normal is local to geometry, which is what we need
    const localNorm = e.face.normal.clone();

    setCracks(prev => [...prev, {
      id: Date.now() + Math.random(),
      pos: localPos,
      norm: localNorm
    }]);
  };

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    // Oscillation subtile maintenue
    meshRef.current.position.y = Math.sin(t * 0.6) * 0.12;
  });

  return (
    <group ref={meshRef}>
      <RoundedBox args={[2.8, 0.28, 1.8]} radius={0.06} smoothness={6} onClick={handleBoxClick}>
        <meshPhysicalMaterial
          color="#8A5A33"
          roughness={0.25}
          roughnessMap={scratchTexture || undefined}
          bumpMap={scratchTexture || undefined}
          bumpScale={0.003}
          metalness={0.0}
          clearcoat={0.8}
          clearcoatRoughness={0.12}
          reflectivity={0.9}
          envMapIntensity={2.5}
        />
      </RoundedBox>

      {cracks.map(c => (
        <group key={c.id}>
          <AnimatedGouge pos={c.pos} norm={c.norm} />
          <Splinters pos={c.pos} norm={c.norm} />
        </group>
      ))}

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
  const [crackMode, setCrackMode] = useState(false);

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
    <div className="relative w-full h-[500px] lg:h-full lg:min-h-[500px]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative w-full h-full"
      >
        {/* Enlarged canvas container with CSS opacity mask to bleed into background naturally */}
        <div 
          className="absolute -inset-16 pointer-events-auto"
          style={{
            WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 45%, transparent 100%)",
            maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 45%, transparent 100%)"
          }}
        >
          <Suspense fallback={<WoodLoader />}>
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [0, 1.2, 4.5], fov: 46 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              style={{ background: "transparent", overflow: "visible" }}
            >
              <SceneLighting />
              <Environment preset="studio" environmentIntensity={0.8} />
              <OrbitControls 
                makeDefault 
                enableZoom={false} 
                enablePan={false}
                minPolarAngle={Math.PI / 3.5} 
                maxPolarAngle={Math.PI / 1.6}
              />
              <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
                <WoodSlab crackMode={crackMode} />
              </Float>
            </Canvas>
          </Suspense>
        </div>
      </motion.div>

      {/* Mode Trigger Toggle Button */}
      <div className="absolute bottom-6 right-6 z-20">
        <button
          onClick={() => setCrackMode(!crackMode)}
          className={cn(
            "flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider backdrop-blur-md transition-all shadow-lg border",
            crackMode 
              ? "bg-amber-500 text-black border-amber-400 shadow-amber-500/20" 
              : "bg-surface text-foreground border-border-subtle hover:bg-white/5 flex-row-reverse"
          )}
          aria-label="Activer le mode usure"
        >
          <Hammer size={16} className={crackMode ? "animate-bounce" : "opacity-70"} />
          {crackMode ? "Mode usure: ON" : "Outil"}
        </button>
      </div>
    </div>
  );
}
