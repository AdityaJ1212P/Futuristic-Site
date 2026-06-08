import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { motion } from "framer-motion";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { webGLSupported } from "@/lib/webgl";

function Planet({ radius, speed, size, color, tilt }: { radius: number, speed: number, size: number, color: string, tilt: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const pivotRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (pivotRef.current) {
      pivotRef.current.rotation.y += speed;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += speed * 2;
    }
  });

  return (
    <group ref={pivotRef} rotation={[0, 0, tilt]}>
      <mesh ref={meshRef} position={[radius, 0, 0]}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.3} />
      </mesh>
    </group>
  );
}

function AsteroidBelt() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
    }
  });

  const asteroids = Array.from({ length: 400 }).map((_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const r = 12 + Math.random() * 2;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    const y = (Math.random() - 0.5) * 0.5;
    const scale = 0.05 + Math.random() * 0.1;
    return (
      <mesh key={i} position={[x, y, z]} scale={[scale, scale, scale]} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#888888" roughness={0.9} />
      </mesh>
    );
  });

  return <group ref={groupRef}>{asteroids}</group>;
}

export function SpaceZoneSection() {
  return (
    <section id="space-zone" className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden">
      <div className="absolute inset-0 z-0">
        {webGLSupported ? (
          <Suspense fallback={null}>
            <Canvas camera={{ position: [0, 10, 20], fov: 60 }}>
              <color attach="background" args={["#000000"]} />
              <ambientLight intensity={0.1} />
              
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[3, 32, 32]} />
                <meshBasicMaterial color="#ffaa00" />
                <pointLight color="#ffaa00" intensity={10} distance={50} />
              </mesh>
              
              <Planet radius={5} speed={0.01} size={0.4} color="#00ffff" tilt={0.1} />
              <Planet radius={8} speed={0.007} size={0.6} color="#ff00ff" tilt={0.2} />
              <Planet radius={15} speed={0.003} size={1.2} color="#0088ff" tilt={-0.1} />
              <Planet radius={22} speed={0.002} size={0.8} color="#aa00ff" tilt={0.3} />
              
              <AsteroidBelt />
              <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
              
              <EffectComposer>
                <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} height={300} intensity={1.5} />
              </EffectComposer>
            </Canvas>
          </Suspense>
        ) : (
          <div className="absolute inset-0" style={{background: 'radial-gradient(ellipse at center, #001133 0%, #000000 70%)'}}>
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <div className="relative w-96 h-96">
                <div className="absolute inset-0 rounded-full border border-yellow-400/40" style={{transform: 'scale(0.15)'}} />
                <div className="absolute inset-0 rounded-full border border-cyan-500/20" style={{width: '40%', height: '40%', top: '30%', left: '30%'}} />
                <div className="absolute inset-0 rounded-full border border-violet-500/20" style={{width: '60%', height: '60%', top: '20%', left: '20%'}} />
                <div className="absolute inset-0 rounded-full border border-blue-500/20" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto bg-black/40 p-8 rounded-lg backdrop-blur-sm border border-cyan-500/20 pointer-events-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-5xl md:text-7xl text-cyan-400 text-glow-cyan mb-6"
        >
          SPACE ZONE
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-sans text-lg text-muted-foreground mb-8 uppercase tracking-widest"
        >
          Navigate through our cosmos of aerospace innovation. Witness rocketry, satellite systems, and astrophysics models in orbit.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Button 
            className="font-display bg-violet-600 hover:bg-violet-500 text-white rounded-none uppercase tracking-widest h-12 px-8 border-glow-violet"
            data-testid="btn-space-zone"
          >
            Explore Aerospace Events
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
