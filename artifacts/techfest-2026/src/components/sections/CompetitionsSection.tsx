import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { webGLSupported } from "@/lib/webgl";

function Shape({ type }: { type: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
    }
  });

  const getGeometry = () => {
    switch (type) {
      case 'robotics': return <boxGeometry args={[1.5, 1.5, 1.5]} />;
      case 'ai': return <icosahedronGeometry args={[1.2, 1]} />;
      case 'coding': return <torusGeometry args={[1, 0.4, 16, 32]} />;
      case 'aerospace': return <coneGeometry args={[1, 2, 16]} />;
      case 'sustainability': return <torusKnotGeometry args={[0.8, 0.3, 64, 16]} />;
      case 'electronics': return <cylinderGeometry args={[0.8, 0.8, 2, 16]} />;
      default: return <boxGeometry args={[1.5, 1.5, 1.5]} />;
    }
  };

  return (
    <mesh ref={meshRef}>
      {getGeometry()}
      <meshStandardMaterial color="#00ffff" wireframe emissive="#00ffff" emissiveIntensity={0.5} />
    </mesh>
  );
}

const shapeIcons: Record<string, string> = {
  robotics: '⬛',
  ai: '◈',
  coding: '◎',
  aerospace: '▲',
  sustainability: '✦',
  electronics: '▮',
};

export function CompetitionsSection() {
  const categories = [
    { id: 'robotics', title: "Robotics", desc: "Build physical machines to solve complex challenges." },
    { id: 'ai', title: "AI & Machine Learning", desc: "Develop models that learn and adapt to data." },
    { id: 'coding', title: "Coding & Hackathon", desc: "Solve algorithmic problems under time pressure." },
    { id: 'aerospace', title: "Aerospace", desc: "Design and fly drones and miniature aircraft." },
    { id: 'sustainability', title: "Sustainability", desc: "Engineer green solutions for a better tomorrow." },
    { id: 'electronics', title: "Electronics", desc: "Create innovative circuits and hardware." },
  ];

  return (
    <section id="competitions" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl text-cyan-500 text-glow-cyan mb-16"
        >
          COMPETITIONS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass neon-border rounded-sm flex flex-col group overflow-hidden"
            >
              <div className="h-32 w-full relative border-b border-cyan-500/20 bg-black/40">
                {webGLSupported ? (
                  <Suspense fallback={null}>
                    <Canvas camera={{ position: [0, 0, 4] }}>
                      <ambientLight intensity={0.5} />
                      <Shape type={cat.id} />
                    </Canvas>
                  </Suspense>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-4xl text-cyan-400 opacity-60 font-display">{shapeIcons[cat.id]}</div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent pointer-events-none" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display text-xl text-cyan-400 mb-2 group-hover:text-glow-cyan transition-all">{cat.title}</h3>
                <p className="font-sans text-muted-foreground text-sm mb-6 flex-1">{cat.desc}</p>
                <Button 
                  variant="outline" 
                  className="font-display uppercase tracking-widest text-xs border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 w-full rounded-none"
                  data-testid={`btn-competition-${cat.id}`}
                >
                  VIEW EVENTS
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
