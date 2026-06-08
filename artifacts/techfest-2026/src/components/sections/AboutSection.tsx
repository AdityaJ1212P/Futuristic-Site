import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import * as THREE from "three";
import { webGLSupported } from "@/lib/webgl";

function RotatingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x += 0.002;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 16, 16]} />
      <meshStandardMaterial color="#00ffff" wireframe emissive="#00ffff" emissiveIntensity={0.8} />
    </mesh>
  );
}

export function AboutSection() {
  const stats = [
    { value: "30+", label: "Years of Legacy" },
    { value: "200+", label: "Events & Competitions" },
    { value: "180+", label: "Countries Reached" },
    { value: "150k+", label: "Footfall" },
  ];

  const milestones = [
    { year: "1998", event: "The Inception" },
    { year: "2006", event: "First International Teams" },
    { year: "2015", event: "Sophia the Robot" },
    { year: "2020", event: "Virtual Techfest" },
    { year: "2026", event: "Beyond Reality" },
  ];

  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl text-cyan-500 text-glow-cyan text-center mb-16"
        >
          ABOUT TECHFEST
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-12 items-center mb-24">
          <div className="w-full lg:w-1/3 h-64 relative">
            {webGLSupported ? (
              <Suspense fallback={null}>
                <Canvas camera={{ position: [0, 0, 5] }}>
                  <ambientLight intensity={0.5} />
                  <RotatingSphere />
                </Canvas>
              </Suspense>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <div className="absolute inset-0 rounded-full border border-cyan-500/40 shadow-[0_0_40px_#00ffff33]" />
                  <div className="absolute inset-4 rounded-full border border-cyan-500/20" />
                  <div className="absolute inset-8 rounded-full bg-cyan-500/10" />
                </div>
              </div>
            )}
          </div>
          
          <div className="w-full lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass neon-border p-6 text-center flex flex-col items-center justify-center rounded-sm"
              >
                <span className="font-display text-3xl md:text-4xl text-cyan-400 text-glow-cyan mb-2">{stat.value}</span>
                <span className="font-sans text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-cyan-500/30 -translate-y-1/2 hidden md:block" />
          <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-4 relative z-10 overflow-x-auto pb-8 md:pb-0 hide-scrollbar">
            {milestones.map((m, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex-shrink-0 w-48 flex flex-col items-center text-center"
              >
                <div className="w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_#00ffff] mb-4" />
                <span className="font-display text-2xl text-cyan-400 mb-2">{m.year}</span>
                <span className="font-sans text-sm text-muted-foreground uppercase">{m.event}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
