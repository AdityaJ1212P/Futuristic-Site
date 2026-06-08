import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { motion } from "framer-motion";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { webGLSupported } from "@/lib/webgl";

function Particles() {
  const points = useRef<THREE.Points>(null);
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(4000 * 3);
    for (let i = 0; i < 4000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 120;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 120;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 120;
    }
    return positions;
  }, []);

  useFrame(() => {
    if (points.current) {
      points.current.rotation.y += 0.0003;
      points.current.rotation.x += 0.0001;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.15} color="#00ffff" transparent opacity={0.6} sizeAttenuation={true} />
    </points>
  );
}

export function HeroSection() {
  const scrollToRegister = () => {
    document.querySelector('#register')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-background">
      <div className="absolute inset-0 z-0">
        {webGLSupported ? (
          <Suspense fallback={null}>
            <Canvas camera={{ position: [0, 5, 25], fov: 60 }}>
              <color attach="background" args={["#000510"]} />
              <ambientLight intensity={0.1} />
              <pointLight position={[10, 10, 10]} color="#00ffff" intensity={2} />
              <pointLight position={[-10, -10, -10]} color="#7c3aed" intensity={2} />
              
              <Stars radius={200} depth={80} count={6000} factor={6} saturation={0} fade speed={1} />
              <Particles />
              
              <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <mesh position={[-5, 2, -10]}>
                  <icosahedronGeometry args={[3, 0]} />
                  <meshStandardMaterial color="#00ffff" wireframe emissive="#00ffff" emissiveIntensity={0.5} />
                </mesh>
              </Float>
              
              <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
                <mesh position={[6, -2, -8]}>
                  <octahedronGeometry args={[2.5, 0]} />
                  <meshStandardMaterial color="#7c3aed" wireframe emissive="#7c3aed" emissiveIntensity={0.5} />
                </mesh>
              </Float>

              <gridHelper args={[200, 60, "#00ffff", "#002244"]} position={[0, -10, 0]} />
              
              <EffectComposer>
                <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} />
              </EffectComposer>
            </Canvas>
          </Suspense>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#001a3a_0%,_#000510_70%)]">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(1px 1px at 15% 25%, #00ffff88 0%, transparent 100%), radial-gradient(1px 1px at 40% 60%, #ffffff55 0%, transparent 100%), radial-gradient(1px 1px at 70% 15%, #7c3aed88 0%, transparent 100%), radial-gradient(1px 1px at 85% 75%, #ffffff44 0%, transparent 100%), radial-gradient(1px 1px at 55% 40%, #00ffff44 0%, transparent 100%)',
              backgroundSize: '100% 100%'
            }} />
          </div>
        )}
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 pt-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="px-4 py-1 rounded-full border border-cyan-500/50 bg-cyan-500/10 mb-8 backdrop-blur-sm"
        >
          <span className="font-sans text-cyan-400 text-xs md:text-sm tracking-[0.2em] uppercase font-semibold">
            JANUARY 14-16, 2026 • IIT BOMBAY
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-[clamp(4rem,10vw,9rem)] leading-none font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-violet-600 text-glow-cyan mb-2"
          data-testid="hero-title"
        >
          TECHFEST
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-[clamp(5rem,12vw,10rem)] leading-none font-black text-transparent bg-clip-text bg-gradient-to-tr from-violet-500 to-cyan-300 text-glow-violet mb-6"
        >
          2026
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="font-sans text-xl md:text-2xl text-muted-foreground tracking-[0.3em] uppercase mb-4"
        >
          BEYOND REALITY — ENGINEERING THE FUTURE
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="font-sans text-sm md:text-lg text-muted-foreground/80 tracking-widest mb-12"
        >
          India's Largest Science & Technology Festival
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <Button 
            size="lg" 
            onClick={scrollToAbout}
            className="font-display bg-cyan-500 hover:bg-cyan-400 text-background text-lg h-14 px-8 rounded-none border-glow-cyan transition-all hover:scale-105"
            data-testid="btn-explore"
          >
            EXPLORE THE FUTURE
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={scrollToRegister}
            className="font-display border-violet-500 text-violet-400 hover:bg-violet-500/20 text-lg h-14 px-8 rounded-none border-glow-violet transition-all hover:scale-105"
            data-testid="btn-register-hero"
          >
            REGISTER NOW
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center pointer-events-none">
        <span className="font-sans text-[10px] text-cyan-400 tracking-[0.3em] mb-4">SCROLL TO EXPLORE</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-cyan-500/0 via-cyan-500 to-cyan-500/0 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/3 bg-white blur-[2px] animate-[bounce_2s_infinite]" />
        </div>
      </div>
    </section>
  );
}
